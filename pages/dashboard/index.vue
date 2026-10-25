<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .flex.column.gap-8.w-100.dashboard-home
    .cards-container.w-100
      CardsGrid(:cards="cards")
    .cards-container.w-100
      .cards-grid-component.flex.a-start.j-between.gap-8.w-100
        .card.flex.column.mh-478.dashboard-chart
          .label.flex.j-between.a-center
            h2.fz-25.fw-400.color-dark-5 Monitoring
          .buttons.flex.a-center.gap-10.pb-10
            nuxt-link(:to="localePath('/companies/monitoring/new/reports/')")
              md-outlined-button(v-tooltip="'View monitoring reports'")
                | Reports
          .dashboard-chart-container
            .dashboard-info-block.flex.gap-24
              .block.flex.gap-10
                .point
                p.text New companies
              .block.flex.gap-10
                .point
                p.text Company updates
            table
              tbody
                tr(v-for="item in 5")
                  td
                  td
                  td
            .dashboard-data-block.flex
              .data
                p.data-text 21 Nov
              .data
                p.data-text 24 Nov
              .data
                p.data-text 27 Nov
              .data
                p.data-text 30 Nov
        .table-card.flex.column.mh-478
          .label.flex.j-between.a-center.pl-20.pr-20
            h2.fz-25.fw-400.color-dark-5 Purchased Profiles
          .buttons.flex.a-center.gap-10.pb-10.pl-20.pr-20.mt-16
            nuxt-link(:to="localePath('/dashboard/history/purchases/profiles/companies/')")
              md-outlined-button(v-tooltip="'View purchased profiles'")
                | History
          .table-container
            table
              thead
                tr
                  th Company
                  th Jurisdiction
                  th Purchased on
                  th
              tbody
                tr(v-for="item in list" :key="item.legalName")
                  td {{ item.legalName }}
                  td
                    div
                      div.flex.a-center.ws-nowrap.t-dark.lh-20
                        svg.home-svg-flag
                          use(:xlink:href="`/flags.svg#f-${item.countryCode.toLowerCase()}`")
                        div.jurisdiction {{ item.jurisdiction }}
                  td {{ item.registeredOn }}
                  td.pr-0
                    md-icon-button.icon-filter
                      md-icon
                        svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                          path(d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z")
          .table-link
            nuxt-link.color-blue-7(to="/dashboard/history/purchases/profiles/companies/")
              md-text-button + 14 more
    .cards-container.w-100
      .cards-grid-component.flex.a-start.j-between.gap-8.w-100
        .card.flex.column.w-100.h-478
          .label.flex.j-between.a-center
            h2.fz-25.fw-400.color-dark-5 New Data
          .buttons.flex.a-center.gap-10.pb-10
            md-outlined-button.w-154(
              id="period"
              @click="toggleFilterMenu"
              v-tooltip="'Select period'"
            )
              div.flex.a-center.gap-10 {{ option }}
                vIcon.size-8(name="arrow_drop_down" size="8")
            client-only
              vDropdownMenu(
                :menu="filtersMenu"
                @action="filtersAction"
                :anchor='"period"'
                :open="isFilterMenuOpen"
                @close="handleMenuClose"
                :width="'154'"
              )
          .dashboard-chart-container
            .dashboard-info-block.flex.gap-24
              .block.flex.gap-10
                .point
                p.text New companies
              .block.flex.gap-10
                .point
                p.text New members
              .block.flex.gap-10
                .point
                p.text New transactions
            table
              tbody
                tr(v-for="item in 5")
                  td
                  td
                  td
                  td
            .dashboard-data-block.flex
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
              .data
                p.data-text 23 Nov
              .data
                p.data-text 27 Nov
</template>

<script>
import { mapState } from 'vuex'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import CardsGrid from '@/components/common/cards-grid.vue'
import ourUnrivaledData from '@/helpers/data/home/our-unrivaled-data'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  name: 'DashboardIndex',
  components: {
    Breadcrumbs,
    CardsGrid,
    Sidebar,
    DashboardSidebar
  },
  async asyncData({ store, $entity }) {
    return {
      isFilterMenuOpen: false,
      option: 'Last 7 days',
      filtersMenu: [
        [
          {
            label: 'Last 7 days',
            action: 'Last 7 days'
          },
          {
            label: 'Last 30 days',
            action: 'Last 30 days'
          },
          {
            label: 'Last 180 days',
            action: 'Last 180 days'
          }
        ]
      ],
      list: ourUnrivaledData,
      sections: dashboardSections
    }
  },
  computed: {
    ...mapState({
      balance: (state) => state.dashboard.balance,
      watchlists: (state) => state.watchlists.items,
      existing: (state) => state.tracking.existing,
      new: (state) => state.tracking.new,
      history: (state) => state.history
    }),
    cards() {
      return [
        {
          label: 'Subscription',
          gap: 'clamp(50px, 5vw, 75px)',
          values: [
            {
              title: 'Current plan:',
              description: 'Basic'
            },
            {
              title: 'Credits left:',
              description: this.balance.credits
            },
            {
              title: 'Expires:',
              description: 'Never'
            }
          ],
          buttons: [
            {
              btnText: 'Upgrade',
              href: '/info/pricing/',
              tooltip: 'Upgrade subscription'
            }
          ]
        },
        // {
        //   label: 'Tracking',
        //   values: [
        //     {
        //       title: 'Active tasks:',
        //       description: [this.existing, this.new]
        //         .map((trackingType) =>
        //           Object.keys(trackingType).map((entityType) => trackingType[entityType].statistics)
        //         )
        //         .flat()
        //         .reduce((prev, curr) => prev + curr)
        //     },
        //     {
        //       title: 'Reports:',
        //       description: 7
        //     },
        //     {
        //       title: 'New events:',
        //       description: 23
        //     }
        //   ],
        //   buttons: [
        //     {
        //       btnTheme: 'white',
        //       btnText: 'View trackings',
        //       outline: true,
        //       href: '#'
        //     },
        //     {
        //       btnTheme: 'gray',
        //       btnText: 'View reports',
        //       href: '#'
        //     }
        //   ]
        // },
        {
          label: 'Lists',
          gap: '120px',
          values: [
            {
              title: 'Lists:',
              description: Object.keys(this.watchlists)
                .map((type) => this.watchlists[type].statistics)
                .reduce((prev, curr) => prev + curr)
            },
            {
              title: 'Companies:',
              description: '-'
            }
          ],
          buttons: [
            {
              btnText: 'Lists',
              href: '/companies/lists/',
              tooltip: 'View lists'
            }
          ]
        },
        {
          label: 'API calls',
          gap: 'clamp(70px, 5vw, 90px)',
          values: [
            {
              title: 'Today:',
              description:
                [Object.values(this.history.browsing), Object.values(this.history.search)]
                  .flat()
                  .map((a) => a.statistics)
                  .reduce((prev, curr) => prev + curr) || '-'
            },
            {
              title: 'This month:',
              description: '-'
            },
            {
              title: 'Total:',
              description: '-'
            }
          ],
          buttons: [
            {
              btnText: 'Documentation ',
              href: '',
              tooltip: 'View API documentation'
            }
          ]
        }
      ]
    }
  },
  methods: {
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
    },
    filtersAction(action) {
      this.option = action
    }
  }
}
</script>

<style scoped>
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
