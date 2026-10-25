<template lang="pug">
.comparison-table-component.overflow-x-auto
  table
    tbody.table-body
      template(v-for="(row, rowIndex) in entities")
        tr.row-menu-name(v-if="typeof row === 'string'" :key="`${rowIndex}-menu-name`")
          th(width="1%") {{ row }}
          td(v-for="index in profilesCount")
        tr(v-else :key="rowIndex")
          template(v-for="(item, index) in row")
            th(v-if="index === 0" width="1%") {{ item }}
            td.ws-nowrap(v-else v-html="item")
</template>

<script>
export default {
  name: 'ComparisonTable',
  props: {
    entities: Array,
    profilesCount: Number
  }
}
</script>
