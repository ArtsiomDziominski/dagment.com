<template lang="pug">
.home-hero-component.rounded-2xl
  .w-container.md
    h1 Find and track companies
    .text Search Dagment by company name and jurisdiction. Check when a business registered, review its status and follow changes to the companies you work with.
    .hero-buttons.flex.gap-10
      nuxt-link(:to="localePath('/account/sign-up/')")
        md-filled-button Sign up for free
      nuxt-link(:to="localePath('/companies/search/')")
        md-outlined-button.color-dark-1 Browse Companies
    p.sub-text.color-gray-4
      nuxt-link.color-blue-7(:to="localePath('/info/')") Read the company research guide
    .home-table-container
      .home-info-block.flex.gap-24
        .block.flex.gap-10
          .point
          p.text New companies
        .block.flex.gap-10
          .point
          p.text New members
        .block.flex.gap-10
          .point
          p.text New transactions
        .block.flex.gap-10
          .point
          p.text New permits
      table
        tbody
          tr(v-for="item in 5")
            td
            td
            td
            td
      .home-data-block.flex
        .data
          p.data-text 9 Nov
        .data
          p.data-text 12 Nov
        .data
          p.data-text 15 Nov
        .data
          p.data-text 18 Nov
        .data
          p.data-text 21 Nov
        .data
          p.data-text 24 Nov
      .home-analytics-block.flex
        .statistics
          p.statistics-text Companies
          .statistics-numbers.flex
            .main-number 205,266,904
            .sub-number +74,940
        .statistics    
          p.statistics-text Members
          .statistics-numbers.flex
            .main-number 411,287,945
            .sub-number +945,709
        .statistics
          p.statistics-text Transactions
          .statistics-numbers.flex
            .main-number 3,232,800,117
            .sub-number +1,334,110
        .statistics
          p.statistics-text Permits
          .statistics-numbers.flex
            .main-number 93,000,910
            .sub-number +46,680
</template>

<script>
export default {
  name: 'Hero'
}
</script>

<style scoped>
md-filled-button {
  --md-filled-button-label-text-size: 25px;
  --md-filled-button-label-text-line-height: 30px;
  --md-filled-button-container-height: 80px;
  width: 262px;

  @media (max-width: 768px) {
    --md-filled-button-label-text-size: 16px;
    --md-filled-button-label-text-line-height: 22px;
    --md-filled-button-container-height: 48px;
    width: 202px;
  }
}
md-outlined-button {
  --md-outlined-button-container-height: 80px;
  --md-outlined-button-label-text-size: 25px;
  --md-outlined-button-label-text-line-height: 30px;
  --md-outlined-button-label-text-color: var(--color-dark-1);
  --md-outlined-button-hover-label-text-color: var(--color-dark-1);
  width: 304px;

  @media (max-width: 768px) {
    --md-outlined-button-label-text-size: 16px;
    --md-outlined-button-label-text-line-height: 22px;
    --md-outlined-button-container-height: 48px;
    width: 228px;
  }
}
</style>
