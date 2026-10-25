<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      .flex.pt-18.pl-20.pr-23.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Orders
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      vTable.w-100.overflow-x-auto.pt-11(:items="orders" emptyMessage="You haven’t add any orders")
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  name: 'DashboardOrders',
  components: {
    Sidebar,
    DashboardSidebar
  },

  async asyncData({ store, $api, $util }) {
    const subscriptions = store.state.dashboard.subscriptions
    const orders = await $api('getOrders')
      .then((res) =>
        res.data.map(({ number, created_at, amount, order_data, status }) => {
          const { object_id, type, subtype } = order_data[0]
          let details

          if (type === 'subscription') {
            details = subscriptions.find((b) => b.id === object_id)?.name
          } else if (type === 'entity_profile' && subtype === 'legal_entity') {
            details = `Company profile #${object_id}`
          }

          return {
            number,
            created_at,
            status: $util.convString(status),
            amount: `${amount} USD`,
            details
          }
        })
      )
      .catch(() => {})

    return {
      orders,
      sections: dashboardSections
    }
  },
  data() {
    return {
      breadcrumbs: [
        {
          name: 'Dashboard',
          href: '/dashboard/'
        },
        'Orders'
      ],
      count: '50',
      sort: '+created_at',
      counts: ['50', '100'],
      sorts: [
        {
          id: '+created_at',
          name: 'Created'
        }
      ]
    }
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    getItems() {}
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
</style>
