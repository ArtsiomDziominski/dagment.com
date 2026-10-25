#!/usr/bin/env python3
"""Состояние сбора: прогресс по разделам, число записей в таблицах, размер базы. Сеть не использует."""
import os
import sqlite3
import sys

path = sys.argv[1] if len(sys.argv) > 1 else "dagment.sqlite"
db = sqlite3.connect(f"file:{path}?mode=ro", uri=True)
print("Сейчас (UTC):", db.execute("select datetime()").fetchone()[0])
print(f"Размер базы: {os.path.getsize(path) / 1024 / 1024:.1f} МБ\n")
print(f"{'раздел':32} {'страница':>9} {'готов':>6} {'записей':>10}  обновлён             ошибка")
for s, page, done, n, err, at in db.execute("select * from _progress"):
    print(f"{s:32} {page:9} {'да' if done else 'нет':>6} {n:10}  {at}  {err or ''}")
print("\nСтрок в таблицах:")
for (t,) in db.execute("select name from sqlite_master where type='table' and name not like '\\_%' escape '\\'"):
    print(f"  {t:32} {db.execute(f'select max(rowid) from \"{t}\"').fetchone()[0] or 0:10}  (уникальных: "
          f"{db.execute(f'select count(*) from \"{t}\"').fetchone()[0]})")
