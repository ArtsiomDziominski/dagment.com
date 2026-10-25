<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      .flex.pt-18.pl-20.pr-23.pb-14.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Notifications
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      .flex.j-end.w-100.pr-23.pl-20.pb-25.gap-10
        .notify-btns.flex.j-between.w-100.gap-10
          div
            md-outlined-button(
                v-tooltip="'Mark all notifications as read'"
              ) 
                md-icon(slot="icon")
                  svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                    path(d="M293-288 100-482l50-50 143 142 51 51-51 51Zm204 0L303-482l51-51 143 143 324-324 51 51-375 375Zm0-203-51-51 172-172 51 51-172 172Z") 
                | Mark all as read
          div
            md-outlined-button(
              v-tooltip="'Notification statuses'"
              id="statuses"
              @click="toggleFilterMenu"
            )
              div.flex.a-center.gap-10 All statuses
                vIcon.size-8(name="arrow_drop_down" size="8")
            client-only
              vDropdownMenu(
                :menu="filtersMenu"
                :anchor='"statuses"'
                :open="isFilterMenuOpen"
                @close="handleMenuClose"
                :width="'139'"
              )
        nuxt-link(:to="'/dashboard/settings/notifications/'")      
          md-icon-button.icon-btn(v-tooltip="'Notification settings'" size="20")
            md-icon
              svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor")
                path(d="m403-96-22-114q-23-9-44.5-21T296-259l-110 37-77-133 87-76q-2-12-3-24t-1-25q0-13 1-25t3-24l-87-76 77-133 110 37q19-16 40.5-28t44.5-21l22-114h154l22 114q23 9 44.5 21t40.5 28l110-37 77 133-87 76q2 12 3 24t1 25q0 13-1 25t-3 24l87 76-77 133-110-37q-19 16-40.5 28T579-210L557-96H403Zm77-240q60 0 102-42t42-102q0-60-42-102t-102-42q-60 0-102 42t-42 102q0 60 42 102t102 42Z")
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  name: 'DashboardNotifications',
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
      isFilterMenuOpen: false,
      // items: [item],
      breadcrumbs: [
        {
          name: 'Dashboard',
          href: '/dashboard/'
        },
        'Subscription'
      ],
      filtersMenu: [
        [
          {
            label: 'Read',
            action: ''
          },
          {
            label: 'Unread',
            action: ''
          }
        ]
      ],
      sections: dashboardSections
    }
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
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
.notify-btns {
  @media (max-width: 460px) {
    flex-direction: column;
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
md-icon-button.icon-btn {
  --md-icon-button-icon-size: 20px;
}
</style>
