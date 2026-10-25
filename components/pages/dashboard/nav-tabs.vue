<template lang="pug">
.sub-nav-component.dashboard.flex
  nuxt-link.tab(:class="{ active: activeTab === 'Dashboard' }" :to="localePath('/dashboard/')") Dashboard
  vDropdown(v-for="(tab, tabIndex) in tabs" :key="tabIndex")
    template(v-slot:activator)
      .tab(:class="{ active: activeTab === tab.name }") {{ tab.name }}
    template(v-slot:list)
      vButton(
        v-for="(link, index) in tab.list"
        :key="index"
        :to="localePath(tab.linksList[index])"
      ) {{ link }}
  nuxt-link.tab(:class="{ active: activeTab === 'Orders' }" :to="localePath('/dashboard/orders/')") Orders
  nuxt-link.tab(
    :class="{ active: activeTab === 'Settings' }"
    :to="localePath('/dashboard/settings/')"
  ) Settings
  nuxt-link.tab(
    :class="{ active: activeTab === 'Support' }"
    :to="localePath('/dashboard/support/')"
  ) Support
</template>

<script>
export default {
  name: 'DashboardNavTabsComponent',
  data() {
    return {
      tabs: [
        {
          name: 'Tracking',
          list: ['Existing companies', 'New companies', 'Existing members', 'New members'],
          linksList: [
            '/dashboard/tracking/existing/companies/',
            '/dashboard/tracking/new/companies/',
            '/dashboard/tracking/existing/members/',
            '/dashboard/tracking/new/members/'
          ]
        },
        {
          name: 'Watchlists',
          list: ['Companies', 'Members'],
          linksList: ['/dashboard/lists/companies/', '/dashboard/lists/members/']
        },
        {
          name: 'History',
          list: ['Companies', 'Members'],
          linksList: ['/dashboard/history/companies/', '/dashboard/history/members/']
        }
      ]
    }
  },
  computed: {
    activeTab() {
      const name = this.getRouteBaseName()
      const path = this.$route.path

      if (path.includes('tracking')) {
        return 'Tracking'
      } else if (path.includes('watchlists')) {
        return 'Watchlists'
      } else if (path.includes('history')) {
        return 'History'
      } else if (path.includes('orders')) {
        return 'Orders'
      } else if (path.includes('settings')) {
        return 'Settings'
      } else if (path.includes('support')) {
        return 'Support'
      }

      if (name === 'dashboard') {
        return 'Dashboard'
      }

      return ''
    }
  }
}
</script>
