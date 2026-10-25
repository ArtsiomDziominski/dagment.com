<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      div.tabs-container.flex.pt-11
        md-tabs
          md-primary-tab.fz-15.pr-26.pl-20
            nuxt-link.flex.a-center.j-center.h-100(:to="'/companies/search/'" :title="'Search companies'") Companies

      .flex.pt-20.pl-20.pb-14.pr-23.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Companies Viewed
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      .flex.gap-9.w-100.pr-20.pl-20.pb-12.overflow-x-auto.overflow-y-hidden
        md-outlined-button(
          v-tooltip="'Monitor updates of selected companies'"
          :disabled="!selected.length"
        )
          md-icon(slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880h40v331q18 11 29 28.5t11 40.5q0 33-23.5 56.5T480-400q-33 0-56.5-23.5T400-480q0-23 11-41t29-28v-86q-52 14-86 56.5T320-480q0 66 47 113t113 47q66 0 113-47t47-113q0-36-14.5-66.5T586-600l57-57q35 33 56 78.5t21 98.5q0 100-70 170t-170 70q-100 0-170-70t-70-170q0-90 57-156.5T440-717v-81q-119 15-199.5 105T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-69-27-129t-74-104l57-57q57 55 90.5 129.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z")
          | Track updates
        md-outlined-button(
          v-tooltip="'Add selected companies to list'"
          :disabled="!selected.length"
        )
          md-icon(slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M200-120v-640q0-33 23.5-56.5T280-840h240v80H280v518l200-86 200 86v-278h80v400L480-240 200-120Zm80-640h240-240Zm400 160v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z")
          | Save
        md-outlined-button(
          v-tooltip="'Export selected companies to file'"
          :disabled="!selected.length"
        )
          md-icon(slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z")
          | Export

      vTable.w-100.overflow-x-auto(
        :items="items"
        renderType="subscription"
        emptyMessage="No matching records found"
      )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  name: 'DashboardHistoryViews',
  components: {
    Sidebar,
    DashboardSidebar
  },
  async asyncData({ store, $api, $util }) {
    const {
      started_at,
      expired_at,
      amount,
      credits = '',
      status
    } = await $api('getSubscriptions').then((res) => res.data)
    const item = {
      started_at,
      expired_at,
      amount,
      amount_usd: `${amount} USD`,
      credits,
      status
    }
    return {
      items: [],
      selected: [],
      // items: [item],
      breadcrumbs: [
        {
          name: 'Dashboard',
          href: '/dashboard/'
        },
        'Subscription'
      ],
      sections: dashboardSections
    }
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    }
  }
}
</script>

<style scoped>
md-tabs {
  width: max-content;
}
md-tabs::part(divider) {
  display: none;
}
.tabs-container {
  position: relative;
}

.tabs-container::after {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 1;
  width: 100%;
  height: 1px;
  background: #cac4d0;
  content: '';
}
h1 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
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
