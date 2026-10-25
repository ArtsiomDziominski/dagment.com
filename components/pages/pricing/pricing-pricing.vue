<script>
export default {
  name: 'PricingPricing',
  props: {
    headers: Array,
    items: Array,
    amount: Number | String
  }
}
</script>

<template lang="pug">
.pricing-table.flex.column.round-4
  .pricing-new-grid.pricing
    .pricing-table-header.flex.a-center.h-47.pl-20.color-gray-5.fw-700(
      v-for="header in headers"
      :key="header"
    ) {{ header }}
  .pricing-new-grid.pricing.pricing-table-row.fz-14.w-100(
    v-for="({ name, unit, credits }, index) in items"
  )
    .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15 {{ name }}
    .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15 {{ unit }}
    .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15 {{ credits }}
    .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15 {{ Math.floor(amount / credits) }}
  //- .p-30.py-40
  //-   .p-30.round-4.c-blue-1(:style="{ background: '#d6f4f8' }") <b>You choose what to use.</b> Credits are deducted from your balance only for the products you use.
</template>
