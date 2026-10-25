<template lang="pug">
.flex.gap-6
  Sidebar
    SearchFiltersSidebar(
      :entityType="entityType"
      :apiFilters="resFilters"
      :filterParams="filterParams"
      @save="saveFilters"
      @load="$setPopup('load-filters')"
      @change="$emit('change')"
    )

  .grow.overflow-x-auto
    slot
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import SearchFiltersSidebar from '@/components/global/sidebar/menu/search/search-filters-sidebar.vue'

export default {
  name: 'Search',
  components: {
    Sidebar,
    SearchFiltersSidebar
  },
  props: {
    entityType: String,
    filterParams: Object,
    selected: Array
  },
  computed: {
    // TODO: Hardcode, while /members/filters doesn't work
    resFilters: ({ $store, entityType }) => $store.state.search.resFilters.legal_entity
  },
  methods: {
    saveFilters() {
      const parameters = Object.entries(this.filterParams).map(([key, value]) => ({
        id: key,
        value
      }))
      this.$setPopup('save-filters', parameters)
    }
  }
}
</script>
