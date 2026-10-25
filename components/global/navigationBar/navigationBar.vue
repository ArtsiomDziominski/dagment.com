<template lang="pug">
  nav.navigation-bar
    nuxt-link.navigation-tab(
      v-for="item in tabs"
      :key="item.href"
      :to="localePath(item.href)"
      :rel="item.rel"
    )
      .navigation-tab__icon(:class="{ active: item.href === activeTabHref }")
        vIcon(:name="item.icon" size="20")
      div.fw-500.fz-13.color-gray-5 {{ item.label }}
</template>

<script>
import { mapState } from 'vuex'
import navigationData from '@/components/global/sidebar/sidebar-navigation'

export default {
  name: 'NavigationBar',
  computed: {
    ...mapState({
      user: (state) => state.auth.user
    }),
    activeTabHref() {
      const pageName = this.getRouteBaseName()
      return this.tabs.find((a) => pageName && pageName.includes(a.href))?.href ?? null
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
