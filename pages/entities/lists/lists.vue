<template lang="pug">
.flex
  Sidebar

  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      div.tabs-container.flex.pt-11
        md-tabs
          md-primary-tab.fz-15.pr-26.pl-20
            nuxt-link.flex.a-center.j-center.h-100(:to="'/companies/search/'" :title="'Search companies'") Companies
          md-primary-tab.fz-15.pr-26
            nuxt-link.flex.a-center.j-center.h-100(:to="'/connections/search/'" :title="'Search connections'") Connections
          md-primary-tab.fz-15.pr-26
            nuxt-link.flex.a-center.j-center.h-100(:to="'#'" :title="'Search real estate'") Real estate

      .px-20.pt-23
        h1.fz-25.fw-400.color-dark-5 Company lists
        .flex.gap-10.w-100.pt-20.pb-12
          md-filled-button(
            v-tooltip="'Add new list'"
            @click="$setPopup('add-new-watchlist', entityType)"
          )
            md-icon(slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
                path(d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z")
            | Add new list

      .table-section.overflow-x-auto
        vTable(
          :items="watchlists.items"
          :entityType="entityType"
          renderType="watchlist"
          emptyMessage="No lists added"
          :page="page"
          :count="Number(table.count)"
          :isLoading="isLoading"
          @changePage="getItems"
        )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'EntitiesLists',
  components: {
    Sidebar,
    Breadcrumbs
  },
  async asyncData({ store, $entity }) {
    const entityType = $entity().type
    await store
      .dispatch('watchlists/getWatchlists', {
        params: {
          type: entityType,
          status: 'active',
          page: 1,
          count: 25
        }
      })
      .catch(() => {})

    return {
      page: 1,
      table: {
        count: '25',
        sort: ''
      },
      isLoading: false,
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'Lists'
      ],
      count: '25',
      sort: '+created_at',
      counts: ['25', '50', '100'],
      sorts: [
        {
          id: '+total_objects',
          name: 'Records'
        },
        {
          id: '+created_at',
          name: 'Created'
        }
      ]
    }
  },
  computed: {
    entityType() {
      return this.$entity().type
    },
    watchlists() {
      return this.$store.state.watchlists.items[this.entityType]
    }
  },
  watch: {
    table: {
      deep: true,
      handler() {
        this.getItems(1)
      }
    }
  },
  methods: {
    getItems(page) {
      this.isLoading = true
      this.$store
        .dispatch('watchlists/getWatchlists', {
          params: {
            type: this.entityType,
            status: 'active',
            page,
            // sort: this.table.sort,
            count: this.table.count
          }
        })
        .then(() => (this.page = page))
        .catch(() => {})
        .finally(() => (this.isLoading = false))
    }
  }
}
</script>

<style scoped>
md-filled-button .label {
  display: flex;
  gap: 10px;
  align-items: center;
}
md-filled-button {
  --md-filled-button-icon-size: 24px;
}
md-tabs {
  width: max-content;
  @media (max-width: 768px) {
    width: 100%;
  }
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
</style>
