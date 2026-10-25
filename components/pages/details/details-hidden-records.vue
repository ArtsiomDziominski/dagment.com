<script>
export default {
  name: 'DetailsHiddenRecords',
  props: {
    fields: Number
  }
}
</script>

<template lang="pug">
tbody.details-hidden-records-component
  tr(v-for="index in 5")
    td(v-for="index in fields")
      .table-loader-element.table-loader-gradient
</template>

<style lang="postcss">
.details-hidden-records-component {
  position: relative;

  &:before {
    position: absolute;
    inset: 0;
    z-index: 10;
    background: #000;
    border-bottom-right-radius: 4px;
    border-bottom-left-radius: 4px;
    opacity: 0.04;
    content: '';
  }

  .table-loader-element {
    height: 24px;
    border-radius: 4px;
  }

  .table-loader-gradient {
    background: #f6f7f8;
    background: linear-gradient(to right, #fafafa 8%, #f4f4f4 38%, #fafafa 54%);
    background-size: 1000px 640px;
  }
}
</style>
