<template lang="pug">
.our-unrivaled-data-component.w-container.md
  h2.home-page-title How to tell similar company names apart
  p.mb-20 Compare the jurisdiction and registration date in these sample records. A shared name alone does not establish that two records refer to the same legal entity.
  .table-container
    table
      thead
        tr
          th Legal name
          th Jurisdiction
          th Status
          th Registered on
      tbody
        tr(v-for="item in $options.list" :key="item.legalName")
          td {{ item.legalName }}
          td
            div
              div.flex.a-center.ws-nowrap.t-dark.lh-20
                svg.home-svg-flag
                  use(:xlink:href="`/flags.svg#f-${item.countryCode.toLowerCase()}`")
                div.jurisdiction {{ item.jurisdiction }}
          td {{ item.status }}
          td {{ item.registeredOn }}
    .table-link
      nuxt-link.mt-auto.color-blue-7(:to="localePath('/companies/search/')") Search companies
</template>

<script>
import ourUnrivaledData from '@/helpers/data/home/our-unrivaled-data'

export default {
  name: 'OurUnrivaledData',
  list: ourUnrivaledData
}
</script>
