<template lang="pug">
  .dataset-filters-popup-component
    .search-input(v-if="!!payload?.params?.isSearch")
      .selected
        input(
          v-model="search"
          :placeholder="placeholder"
          id="dataset-search"
        )
        md-icon-button(v-if="search" @click="search = ''")
          span.material-symbols-rounded close

    .w-100.overflow-x-auto.pb-10.pt-15.overflow-y-auto.table
      FilterTable.w-100(
        :value="selectedFilters"
        :items="items"
        :entityType="entityType"
        :isLoading="isLoading"
        :headers="headers"
        tableClass="style-3"
        :isFieldAvailability="!!payload?.params?.isFieldAvailability"
        :isFieldRecords="!!payload?.params?.isFieldRecords"
        :sortable="true"
        :isFooterShow="!!payload?.params?.isFooterShow"
        :page="$store.state.search.parameters[payload?.filtersApiKey]?.page || 1"
        :count="$store.state.search.parameters[payload?.filtersApiKey]?.count || 1"
        @selectForm="selectForm = $event"
        @setItem="setItem"
        @setAvailability="selectAvailability"
        @setMin="setMin"
        @setMax="setMax"
        @prev="updatePage"
        @next="updatePage"
        @sort-change="onSortChange"
      )
    .flex.j-between.pt-20.pl-23.pr-23
      .flex.shrink-0.gap-20
        md-filled-button(@click="save") Save
      .ml-30.mr-10
        md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import FilterTable from '~/components/pages/entities/search/filters/table/table.vue'
import helpersSearch from '~/helpers/search'

export default {
  name: 'AddToTrackingPopupComponent',
  components: { FilterTable },
  data() {
    return {
      search: '',
      disabled: false,
      settings: null,
      placeholder: '',
      headers: [],
      selectForm: { type: null, count: 50 },
      isLoading: false,
      selectedFiltersPopupNotSaved: [],
      payload: null
    }
  },
  created() {
    this.initPayload()
  },
  mounted() {
    this.updatePage(1)
  },
  computed: {
    selectedFilters: ({ $store, payload, selectedFiltersPopupNotSaved }) => {
      const storeFilter = $store.state.filters?.[payload?.entityType]?.[payload?.filtersApiKey]?.[payload?.field.id] || []
      return [...storeFilter, ...selectedFiltersPopupNotSaved]
    },
    items: ({ payload, search }) => {
      const items = payload?.items || []
      if (!search) return items
      return items.filter(item => {
        return item?.name && typeof item.name === 'string' && item.name.toLowerCase().includes(search.toLowerCase())
      })
    },
    entityType: ({ payload }) => {
      return payload.entityType
    },
    filtersApiKey: ({ payload }) => {
      return payload.filtersApiKey
    }
  },
  destroyed() {
    this.$store.commit('search/setParameters', { filter: this.payload?.filtersApiKey, key: 'page', value: 1 })
    this.$store.commit('search/setParameters', { filter: this.payload?.filtersApiKey, key: 'search', value: '' })
  },
  methods: {
    initPayload() {
      this.payload = JSON.parse(JSON.stringify(this.$store.state.popup.payload))
      this.selectedFiltersPopupNotSaved = []
      this.headers = this.payload.headers
      this.placeholder = `Search ${(this.payload.placeholder || this.payload.title).toLowerCase()}`
      
      console.log('dataset-filters initPayload:', {
        payload: this.payload,
        headers: this.headers,
        isSortable: this.payload?.params?.isSortable
      })
    },
    remove(index) {
      this.items = this.items.filter((e, idx) => idx !== index)
      if (this.items.length === 0) {
        this.$emit('close')
      }
    },
    setItem(item) {
      this.setFiltersPopupNotSaved({ key: 'value', value: item, item })
    },
    setMin({ min, item }) {
      this.setFiltersPopupNotSaved({ key: 'from', value: min, item })
    },
    setMax({ max, item }) {
      this.setFiltersPopupNotSaved({ key: 'to', value: max, item })
    },
    selectAvailability({ availability, item }) {
      this.setFiltersPopupNotSaved({ key: 'availability', value: availability, item })
    },
    setFiltersPopupNotSaved({ key, value, item }) {
      this.selectedFiltersPopupNotSaved = helpersSearch.getFiltersFormat({ key, value, item }, this.selectedFiltersPopupNotSaved) || []
    },
    submit() {
      if (this.disabled) return

      // this.disabled = true
      // this.$api('postExistingTrackings', {
      //   data: this.items.map((e) => ({
      //     type: this.entityType,
      //     object_id: this.$entity().getID(e),
      //     settings: Object.fromEntries(new Map(this.settings.map((e) => [e.field, e.value])))
      //   }))
      // })
      //   .then(() => {
      //     this.$setNotice('success', 'Tracking has been successfully added!')
      //     setTimeout(() => {
      //       this.$emit('close')
      //     }, 1000)
      //   })
      //   .catch(() => {
      //     this.disabled = false
      //     this.$setNotice('error', 'Something went wrong!')
      //   })
    },
    save() {
      this.$store.state.popup.payload.save(this.selectedFiltersPopupNotSaved)
      this.$emit('close')
    },
    async updatePage(page) {
      this.isLoading = true
      // const filtersApiKey = this.payload.filtersApiKey
      // if (this.$store.state.search.parameters?.[filtersApiKey]?.page)
      //   this.$store.commit('search/setParameters', { filter: filtersApiKey, key: 'page', value: page })
      // await this.$store.dispatch('search/updateFilters', { filter: filtersApiKey, items: this.items })
      // this.payload.items = this.$store.getters['search/filters'][filtersApiKey] || []
      this.isLoading = false
    },
    onSortChange(sortData) {
      // Handle sort change event from FilterTable
      console.log('Sort changed:', sortData)
      // You can implement custom sorting logic here if needed
      // For example, emit to parent component or update store
    }
  }
}
</script>
