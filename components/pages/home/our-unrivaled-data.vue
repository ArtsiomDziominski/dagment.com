<template lang="pug">
.our-unrivaled-data-component.w-container.md
  h2.home-page-title Examples of our data
  .table-container
    table
      thead
        tr
          th Legal name
          th Jurisdiction
          th Status
          th Registered on
          th 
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
          td.pr-0
            nuxt-link(:to="localePath(item.href)")
              md-icon-button(aria-label="More info")
                md-icon
                  svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                    path(d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z")
    .table-link
      nuxt-link.mt-auto.color-blue-7(to="/") View all companies   
</template>

<script>
import ourUnrivaledData from '@/helpers/data/home/our-unrivaled-data'

export default {
  name: 'OurUnrivaledData',
  list: ourUnrivaledData
}
</script>
