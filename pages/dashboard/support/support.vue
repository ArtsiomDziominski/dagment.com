<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      .flex.pt-18.pl-20.pr-23.pb-14.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Support
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      .flex.gap-9.w-100.pr-20.pl-20.pb-12
        md-filled-button(
            v-tooltip="'New support request'"
            @click="$setPopup('add-support-ticket')"
          )
            md-icon(slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
                path(d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z")
            | New request      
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
  name: 'DashboardSupportIndex',
  components: {
    Sidebar,
    DashboardSidebar
  },
  // async asyncData({ store }) {
  //   await store.dispatch('support/getTopics')
  //   return {
  //     breadcrumbs: [
  //       {
  //         name: 'Dashboard',
  //         href: '/dashboard/'
  //       },
  //       'Support'
  //     ],
  //     count: '50',
  //     counts: ['50', '100']
  //   }
  // }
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

md-filled-button {
  --md-filled-button-icon-size: 24px;
}
</style>
