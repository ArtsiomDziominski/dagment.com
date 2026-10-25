<template lang="pug">
.flex
  Sidebar

  .grow.p-30.overflow-x-auto
    Breadcrumbs.mb-30(:list="breadcrumbs" mobile-menu-button)

    .bg-light-1.round-4
      .flex.gap-5.w-100.p-30.overflow-x-auto
        vSelect.ml-auto(
          v-tooltip="'Select records to show'"
          v-model="table.count"
          size="small"
          theme="white"
          stable
          single
          :options="counts"
          @change="getItems(1)"
        )
        vSelect(
          v-tooltip="'Select sort order'"
          v-model="table.sort"
          icon="sort"
          size="small"
          theme="white"
          stable
          single
          :options="sorts"
          @change="getItems(1)"
        )
      .table-section
        vTable(
          :items="items"
          :page="page"
          :isLoading="loading"
          :count="Number(table.count)"
          renderType="legal-entity-search-history"
          :entityType="entityType"
          @changePage="changePage"
        )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'EntitiesSearchHistory',
  components: {
    Sidebar,
    Breadcrumbs
  },
  async asyncData({ store, $api }) {
    const items = await $api('getSearchHistory', {
      params: {
        sort: '-created_at'
      }
    })
      .then((res) => res.data)
      .catch(() => {})
    return {
      items,
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'Search history'
      ],
      counts: ['25', '50', '100'],
      page: 1,
      loading: false,
      table: {
        count: '50',
        sort: '-created_at'
      },
      sorts: [
        {
          id: '-created_at',
          name: 'Date'
        },
        {
          id: '+query',
          name: 'Query'
        }
      ]
    }
  },
  computed: {
    entityType() {
      return this.$entity().type
    }
  },
  methods: {
    changePage(page) {
      this.getItems(page)
    },
    getItems(page = 1) {
      this.loading = true
      this.$api('getSearchHistory', {
        params: {
          count: this.table.count,
          sort: this.table.sort,
          page
        }
      })
        .then((res) => (this.items = res.data))
        .finally(() => (this.loading = false))
      this.page = page
    }
  }
}
</script>
