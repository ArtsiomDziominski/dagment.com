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

      .flex.pt-20.pl-20.pr-23.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Company Search History
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      vTable.w-100.overflow-x-auto.pt-11(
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
  name: 'DashboardHistorySearch',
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
