<template lang="pug">
.sidebar-navigation-component.flex.column
  .wrapper.flex.column
    nuxt-link.tab(
      v-for="item in tabs"
      :key="item.href"
      :to="localePath(item.href)"
      :class="{ active: item.href === activeTabHref }"
      :rel="item.rel"
    )
      .icon-wrapper.flex.j-center.a-center
        vIcon(:name="item.icon" size="20")
      div.color-gray-5 {{ item.label }}
</template>

<script>
import { mapState } from 'vuex'
import navigationData from '@/components/global/sidebar/sidebar-navigation'

export default {
  name: 'SidebarNavigation',
  computed: {
    ...mapState({
      user: (state) => state.auth.user
    }),
    activeTabHref() {
      const pageName = this.getRouteBaseName()

      const accountRoutes = ['/account/login/', '/account/password/recovery/', '/account/sign-up/']
      const trackingRoutes = [
        '/companies/monitoring/new/',
        '/companies/monitoring/updates/',
        '/companies/monitoring/updates/reports/',
        '/companies/monitoring/new/reports/'
      ]

      const activeTab = this.tabs.find((a) => pageName && pageName.includes(a.href))

      if (pageName && accountRoutes.includes(pageName)) {
        return this.tabs.find((a) => a.href === '/account/login/')?.href ?? null
      }
      if (pageName && trackingRoutes.includes(pageName)) {
        return this.tabs.find((a) => a.href === '/companies/monitoring/new/')?.href ?? null
      }

      return activeTab?.href ?? null
    },
    tabs() {
      const dashboard = {
        icon: 'dashboard',
        label: 'Dashboard',
        href: this.user ? '/dashboard/' : '/account/login/',
        rel: 'nofollow'
      }
      return [dashboard, ...navigationData]
    }
  }
}
</script>
