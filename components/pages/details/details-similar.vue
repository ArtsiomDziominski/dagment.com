<template lang="pug">
.flex.column.bg-light-1.round-4.mb-30
  .details-item.flex.column
    .flex.a-center.gap-5.w-100.overflow-x-auto.p-30
      h3.fz-15.lh-18 Similar companies
    .w-100.overflow-x-auto
      vTable(
        :value="null"
        :items="items"
        :headers="headers"
        :isLoading="items.length === 0"
        renderType="search"
        :entityType="entityType"
      )
</template>

<script>
export default {
  name: 'DetailsSimilar',
  props: {
    items: Array,
    headers: Array,
    entityType: String
  }
}
</script>
