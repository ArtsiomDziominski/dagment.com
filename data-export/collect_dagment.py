#!/usr/bin/env python3
"""Сбор данных Dagment в SQLite, по таблице на раздел API. Только GET-запросы.

Формат хранения рассчитан на использование во фронте:
  * data        — запись ровно в том виде, в каком её отдаёт API (элемент res.data);
  * record_id, uri, name — вынесены в колонки для поиска (страница компании берёт id из хвоста uri);
  * page, pos   — страница и позиция в выдаче, чтобы воспроизвести список как на сайте;
  * _pages      — параметры запроса и остальная часть ответа (всё, кроме data) по каждой странице;
  * _progress   — последняя сохранённая страница раздела, по ней скрипт продолжает после обрыва.
"""
import argparse
import json
import sqlite3
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

API = "https://api.dagment.com"
KITNUM = "https://api.kitnum.com/v1"
HELPIMI = "https://api.helpimi.com/v1"

# раздел: (путь, arrays как во фронте (store/search.js), функция, достающая основной объект записи)
DATA_SECTIONS = {
    "legal_entities": ("/site/data/v1/legal_entities",
                       "le_legal_entities|le_identifiers|le_industries|le_contacts",
                       lambda r: r.get("legal_entities")),
    "members": ("/site/data/v1/members", "le_members|le_mb_contacts|le_legal_entities",
                lambda r: r.get("members")),
    "real_estate": ("/site/data/v1/real_estate", "le_legal_entities|re_real_estate",
                    lambda r: (r.get("real_estate") or {}).get("real_estate")),
    "accounting": ("/site/data/v1/accounting", "le_legal_entities", lambda r: r.get("accounting")),
    "facilities": ("/site/data/v1/facilities", "le_legal_entities", lambda r: r.get("facilities")),
    "transactions": ("/site/data/v1/transactions", "le_legal_entities", lambda r: r.get("transactions")),
    "permits": ("/site/data/v1/permits", "le_legal_entities", lambda r: r.get("permits")),
    "inspections_and_violations": ("/site/data/v1/inspections_and_violations", "le_legal_entities",
                                   lambda r: r.get("inspections_and_violations")),
    "mergers_and_acquisitions": ("/site/data/v1/mergers_and_acquisitions", "le_legal_entities",
                                 lambda r: r.get("mergers_and_acquisitions")),
}

SINGLE_SECTIONS = {
    "date_types": (API + "/site/data/v1/date_types", {}),
    "kitnum_locations": (KITNUM + "/locations", {"count": 499, "arrays": "translations,aliases,parent_locations", "language_id": 41}),
    "kitnum_industries": (KITNUM + "/business/industries", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_le_types": (KITNUM + "/business/legal_entities/types", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_le_sizes": (KITNUM + "/business/legal_entities/types_by_size", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_le_statuses": (KITNUM + "/business/legal_entities/statuses", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_le_employees": (KITNUM + "/business/legal_entities/employees", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_currencies": (KITNUM + "/common/currencies", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_measures": (KITNUM + "/common/measures", {"count": 499}),
    "kitnum_languages": (KITNUM + "/languages", {"count": 499, "arrays": "translations,aliases"}),
    "kitnum_re_types": (KITNUM + "/real_estate/types", {"count": 499}),
    "kitnum_re_categories": (KITNUM + "/real_estate/categories", {"count": 499}),
    "kitnum_re_land_use": (KITNUM + "/real_estate/land_use", {"count": 499}),
    "kitnum_re_property_use": (KITNUM + "/real_estate/property_use", {"count": 499}),
    "helpimi_kb_topics": (HELPIMI + "/public/kb_topics", {}),
}

NET_ERRORS = (urllib.error.URLError, ValueError, OSError)


class BackendDown(Exception):
    """Сервер подряд не отвечает или отдаёт 5xx — сбор останавливается целиком, чтобы его не нагружать."""


def get(url, params=None, retries=4, backoff=30.0):
    """GET с повторами. Возвращает (data, meta): meta — всё, что пришло в ответе помимо data."""
    if params:
        url += "?" + urllib.parse.urlencode(params, safe="|[]=:")
    req = urllib.request.Request(url, method="GET", headers={"Accept": "application/json"})
    attempt = 0
    while True:
        try:
            with urllib.request.urlopen(req, timeout=60) as resp:
                body = json.loads(resp.read().decode("utf-8"))
            if isinstance(body, dict) and "data" in body:
                return body["data"], {k: v for k, v in body.items() if k != "data"}
            return body, {}
        except urllib.error.HTTPError as e:
            if e.code < 500 and e.code != 429:
                raise  # 4xx — ошибка параметров, повторять бессмысленно
            err = e
        except NET_ERRORS as e:
            err = e
        attempt += 1
        if attempt > retries:
            raise BackendDown(f"{err} (после {attempt} попыток)")
        wait = backoff * 2 ** (attempt - 1)
        print(f"    сбой: {err}; попытка {attempt}/{retries}, пауза {wait:.0f} c", flush=True)
        time.sleep(wait)


def ensure_table(db, table):
    db.execute(f'CREATE TABLE IF NOT EXISTS "{table}" ('
               'rowid INTEGER PRIMARY KEY, record_id TEXT UNIQUE, uri TEXT, name TEXT, '
               'page INTEGER, pos INTEGER, data TEXT NOT NULL, fetched_at TEXT)')
    have = {c[1] for c in db.execute(f'PRAGMA table_info("{table}")')}
    for col, typ in (("uri", "TEXT"), ("name", "TEXT"), ("page", "INTEGER"), ("pos", "INTEGER")):
        if col not in have:  # таблица от старой версии скрипта
            db.execute(f'ALTER TABLE "{table}" ADD COLUMN {col} {typ}')
    db.execute(f'CREATE INDEX IF NOT EXISTS "{table}_uri" ON "{table}" (uri)')
    db.execute(f'CREATE INDEX IF NOT EXISTS "{table}_page" ON "{table}" (page, pos)')


def save(db, table, rows, main_fn=None, page=None):
    ensure_table(db, table)
    if isinstance(rows, dict):
        rows = [rows]
    now = time.strftime("%Y-%m-%dT%H:%M:%S")
    n = 0
    for pos, r in enumerate(rows or []):
        main = (main_fn(r) if main_fn else r) if isinstance(r, dict) else None
        main = main if isinstance(main, dict) else {}
        rid, uri, name = main.get("id"), main.get("uri"), main.get("name")
        db.execute(f'INSERT OR REPLACE INTO "{table}" (record_id, uri, name, page, pos, data, fetched_at) '
                   'VALUES (?, ?, ?, ?, ?, ?, ?)',
                   (str(rid) if rid is not None else None,
                    uri if isinstance(uri, str) else None,
                    name if isinstance(name, str) else None,
                    page, pos, json.dumps(r, ensure_ascii=False), now))
        n += 1
    return n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--db", default="dagment.sqlite")
    ap.add_argument("--pages", type=int, default=2, help="страниц на раздел за запуск; 0 = все")
    ap.add_argument("--count", type=int, default=50)
    ap.add_argument("--delay", type=float, default=3.0, help="интервал между запросами, секунд")
    ap.add_argument("--retries", type=int, default=4, help="повторов при таймауте/5xx, затем остановка сбора")
    ap.add_argument("--only", default="", help="разделы через запятую; по умолчанию все")
    ap.add_argument("--restart", action="store_true", help="игнорировать _progress и начать с первой страницы")
    a = ap.parse_args()
    only = {s for s in a.only.split(",") if s}

    db = sqlite3.connect(a.db)
    db.execute("CREATE TABLE IF NOT EXISTS _runs (id INTEGER PRIMARY KEY, section TEXT, status TEXT, records INTEGER, error TEXT, at TEXT)")
    # _progress: последняя успешно сохранённая страница раздела; done=1 — раздел пройден до конца
    db.execute("CREATE TABLE IF NOT EXISTS _progress (section TEXT PRIMARY KEY, last_page INTEGER, done INTEGER, "
               "records INTEGER, error TEXT, updated_at TEXT)")
    db.execute("CREATE TABLE IF NOT EXISTS _pages (section TEXT, page INTEGER, url TEXT, params TEXT, records INTEGER, "
               "meta TEXT, fetched_at TEXT, PRIMARY KEY (section, page))")
    if a.restart:
        db.execute("DELETE FROM _progress")
    db.commit()

    def log(section, status, count, error=""):
        db.execute("INSERT INTO _runs (section, status, records, error, at) VALUES (?, ?, ?, ?, datetime('now'))",
                   (section, status, count, error[:500]))
        db.commit()
        print(f"{section:32} {status:6} {count:6} {error[:200]}", flush=True)

    def progress(name, page, done, records, error=""):
        db.execute("INSERT OR REPLACE INTO _progress (section, last_page, done, records, error, updated_at) "
                   "VALUES (?, ?, ?, ?, ?, datetime('now'))", (name, page, done, records, error[:500]))

    def page_log(name, page, url, params, n, meta):
        db.execute("INSERT OR REPLACE INTO _pages (section, page, url, params, records, meta, fetched_at) "
                   "VALUES (?, ?, ?, ?, ?, ?, datetime('now'))",
                   (name, page, url, json.dumps(params, ensure_ascii=False), n, json.dumps(meta, ensure_ascii=False)))

    def fetch_paged(name, path, arrays, main_fn):
        row = db.execute("SELECT last_page, done, records FROM _progress WHERE section = ?", (name,)).fetchone()
        page, done, total = row if row else (0, 0, 0)
        if done:
            print(f"{name:32} уже собран полностью ({page} стр.), пропуск", flush=True)
            return total
        if page:
            print(f"{name:32} продолжаю со страницы {page + 1}", flush=True)
        fetched = 0
        while a.pages <= 0 or fetched < a.pages:  # --pages 0 = все страницы
            params = {"arrays": arrays, "page": page + 1}
            if a.count != 50:
                params["count"] = a.count
            started = time.time()
            try:
                rows, meta = get(API + path, params, a.retries)
            except (BackendDown, *NET_ERRORS) as e:
                msg = f"прервано на странице {page + 1} (сохранено страниц: {page}, записей: {total}): {e}"
                progress(name, page, 0, total, msg)
                db.commit()
                raise type(e)(msg) if isinstance(e, BackendDown) else ValueError(msg)
            page += 1
            fetched += 1
            n = save(db, name, rows, main_fn, page)
            total += n
            last = not rows or len(rows) < a.count
            page_log(name, page, API + path, params, n, meta)
            progress(name, page, int(last), total)
            db.commit()  # страница, её записи и прогресс фиксируются одной транзакцией
            print(f"{name:32} стр. {page:6} записей всего {total}", flush=True)
            time.sleep(max(0.0, a.delay - (time.time() - started)))  # --delay = интервал между запросами
            if last:
                break
        return total

    def fetch_single(name, url, params):
        rows, meta = get(url, params, a.retries)
        n = save(db, name, rows)
        page_log(name, 1, url, params, n, meta)
        db.commit()
        return n

    jobs = [(name, lambda name=name, s=s: fetch_paged(name, *s)) for name, s in DATA_SECTIONS.items()]
    jobs += [(name, lambda name=name, s=s: fetch_single(name, *s)) for name, s in SINGLE_SECTIONS.items()]

    try:
        for name, job in jobs:
            if only and name not in only:
                continue
            try:
                log(name, "ok", job())
            except BackendDown as e:
                log(name, "down", 0, str(e))
                print("Сервер не отвечает — сбор остановлен. Повторный запуск продолжит с места обрыва.", flush=True)
                sys.exit(2)
            except NET_ERRORS as e:
                log(name, "error", 0, str(e))
            time.sleep(a.delay)
    except KeyboardInterrupt:
        db.rollback()
        print("Остановлено вручную. Повторный запуск продолжит с места обрыва.", flush=True)
        sys.exit(130)
    finally:
        db.close()
    print("Done:", a.db)


if __name__ == "__main__":
    main()
