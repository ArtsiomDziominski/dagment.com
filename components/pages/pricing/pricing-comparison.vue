<script>
import data from './pricing-comparison'
export default {
  name: 'PricingComparison',
  data() {
    return {
      headers: ['Feature', 'Basic plan', 'Professional plan', 'Custom plan'],
      table: data
    }
  }
}
</script>

<template lang="pug">
.flex.column.bg-light-1.rounded-2xl.pb-30
  h2.px-20.pt-25.pb-20.fz-25.fw-400 Comparison
  .pricing-table
    .mx-auto
    .pricing-new-grid.comparison
      .pricing-table-header.flex.a-start.pl-20.column
      .pricing-table-header.flex.a-start.pl-20.column.gap-10
        .fz-14 Free
        .fz-20.fw-700 $0
        .pt-10.pb-10
          md-outlined-button.color-dark-1 Try for free
      .pricing-table-header.flex.a-start.pl-20.column.gap-10
        .fz-14 PRO
        .fz-20.fw-700 from $39 / month
        .pt-10.pb-10
          md-filled-button Start PRO Plan
      .pricing-table-header.flex.a-start.pl-20.column.gap-10
        .fz-14 Custom
        .fz-20.fw-700 -
        .pt-10.pb-10
          md-outlined-button.color-dark-1 Contact sales
    .pricing-new-grid.comparison.pricing-table-row.fz-14.w-100(
      v-for="([name, basicPlan, professionalPlan, customPlan, tooltip], index) in table"
    )
      .tooltip {{ tooltip }}
      .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15 {{ name }}
      .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15
        .material-symbols-rounded.c-green.ml--4(v-if="basicPlan === true") check
        div(v-else) {{ basicPlan }}
      .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15
        .material-symbols-rounded.c-green.ml--4(v-if="professionalPlan === true") check
        div(v-else) {{ professionalPlan }}
      .pricing-table-cell.flex.a-center.h-47.pl-20.pr-15
        .material-symbols-rounded.c-green.ml--4(v-if="customPlan === true") check
        div(v-else) {{ customPlan }}
</template>

<style scoped>
h2 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-dark-1);
  --md-outlined-button-hover-label-text-color: var(--color-dark-1);
  --md-outlined-button-focus-label-text-color: var(--color-dark-1);
}
</style>
