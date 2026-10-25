<template lang="pug">
.table-component(:class="tableClass")
  table(cellspacing="0")
    thead.table-header.fz-14.color-dark-5
      slot(v-if="$slots.header" name="header")
      tr(v-else)
        th.relative(v-if="value" width="1%")

          div.px-16.flex.j-center
            vCheckbox#select-all-checkbox-search-filter-anchor(
              :value="isAllSelected"
              :disabled="isLoading || !items || !items.length"
              :indeterminate="!!(isIndeterminate && !isAllSelected)"
              @click="checkboxSelect"
            )
          TableSelectForm(
            v-if="isSelectFormOpen"
            v-outside="() => (isSelectFormOpen = false)"
            :selectForm="selectForm"
            :fieldsForm="fieldsForm"
            @apply="selectFormApply"
            @close="isSelectFormOpen = false"
          )

        th(v-for="(header, index) in computedHeaders" :key="header.id")
          div.flex.a-center.gap-4.sortable-th(v-if="header.name" :class="{ 'c-pointer': sortable }")
            div(@click="handleSort(header, index)") {{ header.name }}
            md-icon-button.select-form-btn(v-if="isSortedColumn(header) && sortable" @click="handleSort(header, index)")
              md-icon(v-if="isSortAsc(header)")
                svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                  path(d="M444-192v-438L243-429l-51-51 288-288 288 288-51 51-201-201v438h-72Z")
              md-icon(v-else)
                svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                  path(d="M444-768v438L243-531l-51 51 288 288 288-288-51-51-201 201v-438h-72Z")
            md-icon-button.select-form-btn.sort-hover-icon(v-else-if="!isSortedColumn(header) && sortable" @click="handleSort(header, index)")
              svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                path(d="M444-192v-438L243-429l-51-51 288-288 288 288-51 51-201-201v438h-72Z")
        th(v-if="hasAdditionalHeader")

    tbody.table-body
      template(v-if="isLoading")
        tr(v-for="index in rowsLoading")
          td(v-if="hasCheckbox")
            div.px-16.flex.j-center
              vCheckbox(disabled)
          td(v-for="item in computedHeaders")
            .table-loader-element.table-loader-gradient

      tr.empty(
        v-else-if="!items || !items.length"
        :class="{ 'ta-left': emptyMessage === 'No data yet' }"
      )
        td {{ emptyMessage }}
      slot(
        v-else-if="$scopedSlots.items"
        v-for="(item, index) in items"
        name="items"
        :index="index"
        :item="item"
      )
      template(v-else)
        template(v-for="(computedItem, index) in computedItemsSorted")
          FilterTableRow(
            :key="index"
            :item="items[index]"
            :rowIndex="index"
            :expanded="expandable && expandedRows.includes(index)"
            :expandable="expandable"
            :page="Number(page)"
            :count="count"
            :computedItem="computedItem"
            :hasCheckbox="hasCheckbox"
            :isSelected="!!value.find(v => v.id === items[index].id)"
            :filtersAction="filtersAction"
            :isFilterMenuOpen="openMenus[index]"
            :menuId="'menu-anchor-' + index"
            :isFieldAvailability="!!payload?.params?.isFieldAvailability"
            :isFieldRecords="!!payload?.params?.isFieldRecords"
            :selectOptions="selectOptions"
            :fields="value.find((v) => v.id === items[index].id)"
            @selectAvailability="selectAvailability($event, items[index])"
            @setMin="setMin($event, items[index])"
            @setMax="setMax($event, items[index])"
            @select="rowSelect(items[index])"
          )

  .table-pagination.flex.gap-10(v-if="isFooterShow")
    md-text-button.pagination-btn(
      :disabled="Number(page) === 1"
      @click="$emit('prev', page - 1)") Previous
    md-text-button.pagination-btn(
      :disabled="items.length < count"
      @click="$emit('next', page + 1)") Next
</template>

<script>
import Row from './row.vue'
import TableSelectForm from '~/components/core/table/table-select-form.vue'
import PortalWrapper from '~/components/common/portal-wrapper.vue'
import FilterTableRow from '~/components/pages/entities/search/filters/table/row.vue'
import computeEntities from '~/helpers/render/compute-entities'
import { tableSelectForm } from '~/components/pages/entities/search/filters/table/table'

export default {
  name: 'FilterTable',
  components: {
    FilterTableRow,
    Row,
    TableSelectForm,
    PortalWrapper
  },
  props: {
    value: {
      type: Array,
      default: () => ([])
    },
    renderType: String,
    entityType: String,
    inactive: {
      type: Array,
      default: () => []
    },
    selectType: {
      type: String,
      default: 'table-select-form'
    },
    page: {
      type: [Number, String],
      default: 1
    },
    isLoading: Boolean,
    hasAdditionalHeader: Boolean,
    headers: Array,
    items: {
      type: Array,
      default: () => []
    },
    emptyMessage: {
      type: String,
      default: 'No matching records found'
    },
    count: {
      type: Number,
      default: 50
    },
    tableClass: {
      type: String,
      default: 'style-2'
    },
    rowsLoading: {
      type: Number,
      default: 10
    },
    isFieldRecords: {
      type: Boolean,
      default: false
    },
    isFieldAvailability: {
      type: Boolean,
      default: false
    },
    currentSort: {
      type: String,
      default: ''
    },
    sortOptions: {
      type: Array,
      default: () => []
    },
    expandable: {
      type: Boolean,
      default: false
    },
    sortable: {
      type: Boolean,
      default: false
    },
    isFooterShow: {
      type: Boolean,
      default: false
    },
    externalSort: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isSelectFormOpen: false,
      selectForm: { type: '', count: '' },
      activeMenuIndex: null,
      openMenus: {},
      selectOptions: [
        {
          id: 'is_any_of',
          name: 'Include value'
        },
        {
          id: 'is_not_any_of',
          name: 'Exclude value'
        }
      ],
      expandedRows: [],
      sort: { id: '', index: '2', name: 'Datasets', type: 'desc' }
    }
  },
  computed: {
    popupPayload: ({ $store }) => $store.state.popup.payload,
    fieldsForm: ({ popupPayload }) => tableSelectForm.default,
    computedItems: ({ entityType, items, computedHeaders, routeType }) =>
      computeEntities(entityType, { items, headers: computedHeaders }, routeType),
    defaultSortFromHeaders() {
      // Find the first header with sortDefault configuration
      console.log('defaultSortFromHeaders called:', { 
        headers: this.computedHeaders,
        headersCount: this.computedHeaders?.length 
      });
      
      const headerWithSortDefault = this.computedHeaders?.find(header => header.sortDefault)
      console.log('Found header with sortDefault:', headerWithSortDefault);
      
      if (headerWithSortDefault) {
        const index = this.computedHeaders.indexOf(headerWithSortDefault)
        const result = {
          id: headerWithSortDefault.id,
          index: index.toString(),
          name: headerWithSortDefault.name,
          type: headerWithSortDefault.sortDefault
        }
        console.log('Returning default sort:', result);
        return result;
      }
      return null
    },
    computedItemsSorted() {
      const items = Array.isArray(this.computedItems) ? [ ...this.computedItems ] : [];
      
      console.log('computedItemsSorted called:', { 
        sort: this.sort, 
        itemsCount: items.length,
        computedItems: this.computedItems 
      });
      
      // If no sort is applied or sort name is 'Datasets', return items as is
      if (!this.sort.name || this.sort.name === 'Datasets') {
        return this.sort.type === 'desc' ? items : items.reverse();
      }

      const sortIndex = Number(this.sort.index);
      const sortType = this.sort.type === 'desc' ? -1 : 1;

      const sorted = items.slice().sort((a, b) => {
        const aValue = a[sortIndex]?.value ?? '';
        const bValue = b[sortIndex]?.value ?? '';
        
        console.log('Sorting values:', { aValue, bValue, sortIndex, sortType });
        
        // Handle numeric values
        if (!isNaN(aValue) && !isNaN(bValue) && aValue !== '' && bValue !== '') {
          return (Number(aValue) - Number(bValue)) * sortType;
        }
        
        // Handle date values (basic check for date format)
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (dateRegex.test(aValue) && dateRegex.test(bValue)) {
          return (new Date(aValue) - new Date(bValue)) * sortType;
        }
        
        // Handle string values
        return String(aValue).localeCompare(String(bValue)) * sortType;
      });
      
      console.log('Sorted result:', sorted);
      return sorted;
    },
    computedHeaders: ({ headers, $store, routeType }) => {
      return headers || $store.state.headers[routeType]
    },
    // isAllSelected: ({ items, value }) => !!(items.length && items.every((item) => value.find((v) => item.id === v.item.id))),
    isAllSelected: ({ items, value }) => !!(items.length && value?.length && items.every((item) => value.find((v) => item.id === v.id))),
    isIndeterminate: ({ items, value }) => items.length && value?.length && items.some((item) => value.find((v) => item.id === v.id)),
    // isIndeterminate: ({ items, value }) => items.length && items.some((item) => value.find((v) => item.id === v.item.id)),
    hasCheckbox: ({ value }) => Array.isArray(value),
    filterForms: ({ isFilterForms }) => isFilterForms,
    payload: ({ $store }) => $store.state.popup.payload,
  },
  watch: {
    selectForm: {
      deep: true,
      handler(val) {
        this.$emit('selectForm', val)
      }
    },
    defaultSortFromHeaders: {
      handler(newSort) {
        if (newSort && !this.sort.id && !this.externalSort) {
          this.sort = { ...newSort }
        }
      },
      immediate: true
    },
    externalSort: {
      handler(newSort) {
        if (newSort) {
          this.sort = { ...newSort }
        }
      },
      immediate: true
    }
  },
  mounted() {
    // Initialize default sort if available and no external sort is provided
    if (this.defaultSortFromHeaders && !this.sort.id && !this.externalSort) {
      this.sort = { ...this.defaultSortFromHeaders }
    }
  },
  methods: {
    checkboxSelect() {
      if (this.selectType === 'simple') this.setAll()
      this.isSelectFormOpen = !this.isSelectFormOpen
    },
    setAll() {
      this.items.forEach(item => this.rowSelect(item))
    },
    selectFormApply({ type, count }) {
      if (['all-records'].includes(type)) this.setAll()
      else if (type === 'this-page')
        this.items.forEach(item => this.rowSelect(item))
      else if (type === 'first-records') {
        const itemsFiltered = this.items.slice(0, count).filter(item => !this.value.find((v) => v.id === item.id))
        itemsFiltered.forEach(item => this.rowSelect(item))
      }
      else if (type === null) this.value.forEach((val) => this.rowSelect(val.item))
      this.selectForm = { type, count }
    },
    rowSelect(rowItem) {
      this.selectForm.type = this.value.length ? 'row-selected' : null
      this.$emit('setItem', rowItem)
    },
    setMin(min, item) {
      this.$emit('setMin', { min, item })
    },
    setMax(max, item) {
      this.$emit('setMax', { max, item })
    },
    selectAvailability(availability, item) {
      this.$emit('setAvailability', { item, availability })
    },
    filtersAction(action, item) {
      const actions = {
        'edit-watchlist': (item) => this.$setPopup('edit-watchlist', item),
        'delete-watchlist': (item) => this.$setPopup('delete-watchlist', item),
        'add-to-watchlist': (item) => this.$setPopup('add-to-watchlist', [item]),
        'track-changes': () => {
          return
        },
        delete: (item) =>
          this.$setPopup('remove', {
            type: this.renderType,
            entityType: this.entityType,
            items: [item]
          }),
        'view-list': (item) => {
          this.navigate({ href: `${this.$route.path}${item.number}/` })
        },
        'view-profile': (item) => {
          window.open(
            this.localePath(`/datasets/view/${item.id}`),
            '_blank',
            'noopener,noreferrer'
          )
        }
      }
      actions[action](item)
    },
    handleSort(header, index) {
      if (!this.sortable) return
      
      console.log('handleSort called:', { header, index, currentSort: this.sort })
      
      // If clicking on the same header, toggle sort direction
      if (this.sort.name === header.name) {
        this.sort.type = this.sort.type === 'asc' ? 'desc' : 'asc';
      } else {
        // If clicking on a different header, set new sort
        this.sort.name = header.name;
        this.sort.index = index;
        this.sort.id = header.id;
        
        // Use default sort direction from header configuration if available
        this.sort.type = header.sortDefault || 'asc';
      }
      
      console.log('New sort:', this.sort)
      
      // Emit sort change event to parent component
      this.$emit('sort-change', {
        header,
        index,
        sort: { ...this.sort }
      });
    },
    isSortedColumn(header) {
      return this.sort.name === header.name
    },
    isSortAsc(header) {
      return this.sort.name === header.name && this.sort.type === 'asc'
    }
  }
}
</script>

<style scoped>
.sort-hover-icon {
  opacity: 0;
  transition: opacity 0.2s;
}
.sortable-th:hover .sort-hover-icon {
  opacity: 1;
}
</style>
