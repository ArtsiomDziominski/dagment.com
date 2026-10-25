<template lang="pug">
Search(
  :breadcrumbs="breadcrumbs"
  :entityType="entityType"
  :filterParams="filterParams"
  :selected="selected"
  @change="changePage(1, $event)"
)
  .bg-light-1.rounded-2xl
    .flex.gap-5.w-100.p-30.overflow-x-auto
      vButton(
        v-tooltip="'Monitor changes'"
        theme="white"
        icon="track_changes"
        :disabled="!selected.length"
        @click="$setPopup('add-to-tracking', selected)"
      ) Monitor changes
      vButton(
        v-tooltip="'Add to list'"
        theme="white"
        icon="bookmark_add"
        :disabled="!selected.length"
        @click="$setPopup('add-to-watchlist', selected)"
      ) Add to list
      vButton(
        v-tooltip="'Export'"
        :to="localePath('/companies/export/')"
        theme="white"
        icon="download"
        :disabled="!selected.length"
      ) Export
      ComparisonSelect.mr-auto(:disabled="!selected.length" @addToComparison="addToComparison")
      vSelect.ml-30(
        v-tooltip="'Select records to show'"
        v-model="table.count"
        size="small"
        theme="white"
        stable
        single
        :options="counts"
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
      )

    .w-100.overflow-x-auto
      vTable(
        ref="table"
        v-model="selected"
        :headers="headers"
        :items="entities"
        :page="page"
        :isLoading="isLoading"
        :count="Number(table.count)"
        renderType="search"
        :entityType="entityType"
        @selectForm="selectForm = $event"
        @changePage="changePage"
      )
</template>

<script>
import Search from '@/components/pages/entities/search.vue'
import ComparisonSelect from '@/components/pages/comparison/comparison-select.vue'

import computeFilters from '@/helpers/logic/util/compute-filters'

export default {
  name: 'EntitiesBrowsingHistory',
  components: {
    Search,
    ComparisonSelect
  },
  beforeRouteLeave(to, from, next) {
    this.$setTemporal({
      type: this.selectForm.type,
      count: this.selectForm.count,
      items: this.selected.length ? this.selected : this.entities
    })
    next()
  },
  async asyncData({ store, $entity, $api }) {
    const { type: entityType } = $entity()
    await store.dispatch('search/getFilters', entityType).catch(() => {})
    const entities = await $api('getBrowsingHistory', {
      params: {
        subtypes: 'legal_entity',
        sort: '-created_at'
      }
    })
      .then((res) => res.data)
      .catch(() => {})
    return {
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        'Browsing history'
      ],
      headers: [
        {
          name: 'Date',
          id: 'date'
        },
        ...store.state.headers['/companies/search/']
      ],
      selectForm: { type: null, count: 50 },
      filterParams: {},
      entityType,
      entities,
      selected: [],
      page: 1,
      table: {
        count: '50',
        sort: '-created_at'
      },
      isLoading: false,
      counts: ['25', '50', '100'],
      sorts: [
        {
          id: '+total_objects',
          name: 'Records'
        },
        {
          id: '-created_at',
          name: 'Created'
        }
      ]
    }
  },
  watch: {
    table: {
      deep: true,
      handler() {
        this.changePage(1)
      }
    },
    '$route.query': {
      deep: true,
      handler({ q: newQ }, { q: oldQ }) {
        if (newQ !== oldQ) this.changePage(1)
      }
    }
  },
  methods: {
    addToComparison() {
      const entity = this.$entities[this.entityType]

      this.$store.commit(
        'comparison/addItems',
        this.selected.map((a) => entity.getID(a))
      )
    },
    changePage(page, filter = {}) {
      this.$util.scrollTo('top', this.$refs.table)
      if (this.page !== page) {
        const { q } = this.$route.query
        const query = { page }
        if (this.$route.query) query.q = q
        this.page = page
        this.$router.replace({
          path: this.$route.path,
          query
        })
      }
      this.getItems(filter)
    },
    getItems(filters = {}) {
      this.filterParams = filters
      const computedFilter = computeFilters(filters)
      const { count, sort } = this.table
      // const { q } = this.$route.query
      const params = {
        subtypes: 'legal_entity',
        count,
        page: this.page,
        sort,
        // 'count[type=le_legal_entities]': count,
        ...computedFilter
      }
      // if (q) params['le_le_q[accuracy=]'] = q

      this.isLoading = true
      this.$api('getBrowsingHistory', { params })
        .then((res) => (this.entities = res.data))
        .catch(() => {})
        .finally(() => (this.isLoading = false))
    }
  }
}
</script>
