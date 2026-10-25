<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .dashboard-container
    .flex.column.w-100
      .flex.j-between.a-center.pt-18.pl-20.pr-23
        h1.fz-25.fw-400.color-dark-5 Notification Settings
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")
      .table-container.pb-30
        table
          thead
            tr
              th Type
              th Notify in dashboard
              th Notify by email
          tbody
            tr
              td Monitoring reports
              td
                vSwitch
              td
                vSwitch
            tr
              td News
              td
                vSwitch
              td
                vSwitch
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  components: {
    Sidebar,
    DashboardSidebar
  },
  data() {
    return {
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
