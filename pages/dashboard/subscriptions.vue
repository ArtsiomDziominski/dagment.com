<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      .flex.pt-18.pl-20.pr-23.pb-14.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Subscriptions
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")
  
      .flex.gap-9.w-100.pr-20.pl-20.pb-12
        nuxt-link(:to="localePath('/info/pricing/')")
          md-filled-button(
            v-tooltip="'Upgrade subscription'"
          )
            md-icon(:style="'width: 20px; height: 20px;'" slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
                path(d="M280-160v-66.67h400V-160H280Zm166.67-166.67V-673L331.33-558l-46.66-46.67L480-800l195.33 195.33L628.67-558 513.33-673v346.33h-66.66Z")
            | Upgrade        
      vTable.w-100.overflow-x-auto(
        :items="items"
        renderType="subscription"
        emptyMessage="You haven’t add any subscription"
      )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  name: 'DashboardHistoryPurchasesProfiles',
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
h1 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
md-icon.upgrate-icon {
  --md-icon-size: 40px !important;
}
</style>
