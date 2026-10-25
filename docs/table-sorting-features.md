# Функциональность сортировки таблиц

## Обзор

Компонент `FilterTable` теперь поддерживает расширенную функциональность сортировки с использованием конфигурации `sortDefault` из JSON файлов.

## Новые возможности

### 1. Автоматическая сортировка по умолчанию

Компонент автоматически применяет сортировку по умолчанию из конфигурации headers, если в них указан `sortDefault`:

```json
{
  "tableColumns": [
    {
      "id": "companies",
      "name": "Companies",
      "sortDefault": "desc"
    },
    {
      "id": "asset",
      "name": "Asset",
      "sortDefault": "asc"
    }
  ]
}
```

### 2. Улучшенная сортировка данных

- **Числовые значения**: Автоматическое определение и сортировка числовых данных
- **Даты**: Поддержка сортировки дат в формате YYYY-MM-DD
- **Строковые значения**: Локализованная сортировка строк

### 3. Интерактивная сортировка

- Клик по заголовку колонки для сортировки
- Повторный клик для изменения направления сортировки (asc ↔ desc)
- Визуальные индикаторы текущей сортировки
- Hover эффекты для неактивных колонок

## Использование

### Базовое использование

```vue
<template>
  <FilterTable
    :headers="headers"
    :items="items"
    :sortable="true"
    @sort-change="onSortChange"
  />
</template>

<script>
export default {
  methods: {
    onSortChange(sortData) {
      console.log('Sort changed:', sortData)
      // sortData содержит:
      // {
      //   header: { id, name, sortDefault },
      //   index: 0,
      //   sort: { id, index, name, type }
      // }
    }
  }
}
</script>
```

### Управление сортировкой извне

```vue
<template>
  <FilterTable
    :headers="headers"
    :items="items"
    :sortable="true"
    :external-sort="externalSort"
    @sort-change="onSortChange"
  />
</template>

<script>
export default {
  data() {
    return {
      externalSort: {
        id: 'companies',
        index: '1',
        name: 'Companies',
        type: 'desc'
      }
    }
  }
}
</script>
```

### Конфигурация headers с sortDefault

```javascript
const headers = [
  {
    id: 'name',
    name: 'Name',
    sortDefault: 'asc' // Сортировка по возрастанию по умолчанию
  },
  {
    id: 'companies',
    name: 'Companies',
    sortDefault: 'desc' // Сортировка по убыванию по умолчанию
  },
  {
    id: 'date',
    name: 'Date'
    // Без sortDefault - сортировка по возрастанию при клике
  }
]
```

## События

### sort-change

Вызывается при изменении сортировки:

```javascript
{
  header: {
    id: 'companies',
    name: 'Companies',
    sortDefault: 'desc'
  },
  index: 1,
  sort: {
    id: 'companies',
    index: '1',
    name: 'Companies',
    type: 'desc'
  }
}
```

## Props

### externalSort

- **Тип**: `Object`
- **По умолчанию**: `null`
- **Описание**: Внешнее управление сортировкой

```javascript
{
  id: 'column-id',
  index: '0',
  name: 'Column Name',
  type: 'asc' // или 'desc'
}
```

### sortable

- **Тип**: `Boolean`
- **По умолчанию**: `false`
- **Описание**: Включает/выключает возможность сортировки

## Примеры конфигурации

### legal_entity.json

```json
{
  "tableColumns": [
    {
      "id": "companies",
      "name": "Companies",
      "sortDefault": "desc"
    },
    {
      "id": "asset",
      "name": "Asset",
      "sortDefault": "asc"
    },
    {
      "id": "status",
      "name": "Status",
      "sortDefault": "desc"
    }
  ]
}
```

## Обратная совместимость

Все изменения обратно совместимы. Существующие таблицы продолжат работать без изменений.
