<template lang="pug">
.flex
  Sidebar

  .grow.overflow-x-auto
    .grow
      .bg-light-1.rounded-2xl
        .terms-component.px-20.py-20(id="section1")
          .pr-10.back-button
            md-icon-button
              md-icon
                svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                  path(d="m330-444 201 201-51 51-288-288 288-288 51 51-201 201h438v72H330Z")

          .flex.column.a-center.terms-info.pb-25
            .w-100
              .mw-700.w-100.lh-24.flex.column.gap-24
                .flex.gap-13.a-center.pb-20.bread-crumbs-wrapper
                  .back-button-mobile
                    md-icon-button.back-btn
                      md-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                          path(d="m330-444 201 201-51 51-288-288 288-288 51 51-201 201h438v72H330Z")
                  .fz-14.bread-crumbs Our data
                  md-icon.bread-crumbs-icon.color-gray-4
                    svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#7f7f7f")
                      path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
                  .fz-14.bread-crumbs Data sources
              .mw-700.w-100.lh-24.flex.column.gap-24.pt-23
                h1.color-black.m-0.fz-45.fw-400 Data sources
                InfoNavMenuMobile(:sections="menu")
                div.pt-22.pb-8.m-0(v-html="data.sources")
              section(id="section2").pt-25
                .mw-700.w-100.lh-24.flex.column.gap-24
                  h2.color-black.m-0.fz-25.fw-400 Update frequency
                  p.m-0(v-html="data.frequency.first")
                  .c-yellow.mt-7.mb-10.bg-color-yellow-1.round-8.px-16.py-16
                    div.fz-14
                      strong Upgrade
                      |  your subscription in order to add monitoring.

                img.pb-40.pt-40(src="/images/home/info.png" alt="")
                .mw-700.w-100.lh-24.flex.column.gap-24
                  p.m-0.pt-4.pb-8(v-html="data.frequency.second")
              section(id="section3").pt-23
                .mw-700.w-100.lh-24.flex.column.gap-24
                  h2.color-black.m-0.fz-25.fw-400 Locations
                  p.m-0(v-html="data.locations.first")
                  p.m-0(v-html="data.locations.second")
                .table-container.mt-45.mb-25
                  table
                    thead
                      tr
                        th UBI
                        th BusinessName
                        th Email Address
                        th Phone Number
                        th
                        th
                        th
                    tbody
                      tr(v-for="item in options" :key="item.ubi")
                        td {{ item.ubi }}
                        td {{ item.businessName }}
                        td {{ item.email }}
                        td {{ item.phone }}
                        td
                        td
                        td
              section(id="section4").pt-25
                .mw-700.w-100.lh-24.flex.column.gap-20
                  h2.color-black.m-0.fz-25.fw-400.pb-4 Federal and local level authorities

                  p.m-0.pb-4(v-html="data.authorities.first")
                  .pl-10.pr-10
                    .flex.gap-15.a-center.mb-15
                      .flex.j-center.a-center.fz-15 &#129062;
                      div.fz-16 Washington State Secretary of State
                    .flex.gap-15.a-center.mb-15
                      .flex.j-center.a-center.fz-15 &#129062;
                      div.fz-16 United States Patent and Trademark Office
                    .flex.gap-15.a-center
                      .flex.j-center.a-center.fz-15 &#129062;
                      div.fz-16 Department of Licensing

                  p.m-0.pt-4(v-html="data.authorities.second")
                  div
                    .flex.gap-15.a-center.mb-6
                      .bg-gray-5.rounded-2xl.p-4.color-white.mw-24.h-32.flex.j-center.a-center.fz-15 1
                      div.fz-16 United States
                    .flex.gap-15.a-center.mb-6
                      .bg-gray-5.rounded-2xl.p-4.color-white.mw-24.h-32.flex.j-center.a-center.fz-15 2
                      div.fz-16 Japan
                    .flex.gap-15.a-center
                      .bg-gray-5.rounded-2xl.p-4.color-white.mw-24.h-32.flex.j-center.a-center.fz-15 2
                      div.fz-16 Germany

                JsonFormatter.pt-40(:jsonData="code")
          InfoNavMenu(:sections="menu")
</template>

<script>
import { mapState } from 'vuex'

import Sidebar from '@/components/global/sidebar/sidebar.vue'
import data from './info-data'
import code from './info-code'
import JsonFormatter from './info-code.vue'
import options from './info-data-table'
import InfoNavMenu from './info-nav-menu.vue'
import InfoNavMenuMobile from './info-nav-menu-mobile.vue'

export default {
  name: 'InfoContactUs',
  components: {
    Sidebar,
    JsonFormatter,
    InfoNavMenu,
    InfoNavMenuMobile
  },
  data() {
    return {
      data: data,
      code: code,
      options: options,
      menu: [
        {
          name: 'Back to top',
          href: '#section1'
        },
        {
          name: 'Update frequency',
          href: '#section2'
        },
        {
          name: 'Locations',
          href: '#section3'
        },
        {
          name: 'Federal and local level authorities',
          href: '#section4'
        }
      ]
    }
  },
  // async asyncData({ store }) {
  //   await store.dispatch('support/getSupportToken').catch(() => {})
  // },
  // mounted() {
  //   this.$prism.highlightElement(this.$refs.codeBlock)
  // },
  computed: {
    ...mapState({
      user: (state) => state.auth.user
    })
  }
}
</script>

<style scoped>
h1 {
  letter-spacing: 2.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
h2 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
p {
  letter-spacing: 0.1px;
  word-break: keep-all;
}
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-gray-5);
  --md-outlined-button-hover-label-text-color: var(--color-gray-5);
  --md-outlined-button-pressed-label-text-color: var(--color-gray-5);
  --md-outlined-button-focus-label-text-color: var(--color-gray-5);
  --md-outlined-button-icon-color: var(--color-gray-5);
  --md-outlined-button-hover-icon-color: var(--color-gray-5);
  --md-outlined-button-pressed-icon-color: var(--color-gray-5);
  --md-outlined-button-focus-icon-color: var(--color-gray-5);
}
</style>
