<template lang="pug">
.flex
  Sidebar
    DashboardSidebar(:sections="sections")

  .grow
    //- Breadcrumbs.mb-30(:list="breadcrumbs" mobile-menu-button)
    CardsGrid(:cards="cards")
</template>

<script>
import { mapState } from 'vuex'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import CardsGrid from '@/components/common/cards-grid.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  name: 'EntitiesHistory',
  components: {
    Sidebar,
    CardsGrid,
    Breadcrumbs
  },
  async asyncData({ store }) {
    await store.dispatch('history/getFilters').catch(() => {})
  },
  data() {
    return {
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'History'
      ],
      sections: dashboardSections
    }
  },
  computed: {
    ...mapState({
      history: (state) => state.history
    }),
    cards() {
      return [
        {
          icon: 'visibility',
          label: 'Browsing history',
          value: this.history.browsing.legal_entity.statistics,
          btnTheme: 'white',
          btnText: 'View',
          href: '/companies/history/browsing/'
        },
        {
          icon: 'youtube_searched_for',
          label: 'Search history',
          value: this.history.search.legal_entity.statistics,
          btnTheme: 'white',
          btnText: 'View',
          href: '/companies/history/search/'
        }
      ]
    }
  }
}
</script>
