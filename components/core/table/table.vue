<template lang="pug">
.table-component(:class="tableStyle")
  table(cellspacing="0")
    thead.table-header.fz-14.color-dark-5
      slot(v-if="$slots.header" name="header")
      tr(v-else)
        th.relative(v-if="value" width="1%")
          //- vCheckbox#select-all-checkbox-anchor(
          //-   :value="selected.length !== 0"
          //-   :icon="selected.length ? (isAllSelected ? 'check' : 'remove') : 'check'"
          //-   :disabled="isLoading || !items || !items.length"
          //-   @click="checkboxSelect"
          //- )
          vCheckbox#select-all-checkbox-anchor(
            :value="selected.length !== 0"
            :disabled="isLoading || !items || !items.length"
            :indeterminate="selected.length !== 0"
            @click="checkboxSelect"
          )
          PortalWrapper(anchor="#select-all-checkbox-anchor" :disabled="!isSelectFormOpen")
            TableSelectForm(
              v-if="isSelectFormOpen"
              v-outside="() => (isSelectFormOpen = false)"
              :selectForm="selectForm"
              @apply="selectFormApply"
              @close="isSelectFormOpen = false"
            )

        th(v-if="tableStyle === 'style-1'" :style="{ width: value === undefined ? '1%' : 'auto' }")
          .w-100.j-center.ta-center #
        th(v-for="(header, index) in computedHeaders" :key="header.id")
          div.flex.a-center.gap-4
            div {{ header.name }}
            md-icon-button.select-form-btn(
              v-if="(header.name === 'Legal name' && index === 0) || (header.name === 'Created on' && index === 0)"
            )
              md-icon
                svg(xmlns="http://www.w3.org/2000/svg" height="15px" viewBox="0 -960 960 960" width="15px" fill="currentColor")
                  path(d="M444-768v438L243-531l-51 51 288 288 288-288-51-51-201 201v-438h-72Z")
        th(v-if="hasAdditionalHeader")
        th(v-if="tableStyle === 'style-1' && (buttons && buttons.length) || (filtersMenu && filtersMenu.length)")

    tbody.table-body
      template(v-if="isLoading")
        tr(v-for="index in 10")
          td(v-if="hasCheckbox")
            vCheckbox(disabled)
          td(v-for="item in computedHeaders")
            .table-loader-element.table-loader-gradient
          td(v-if="buttons")
            .table-loader-element.buttons.table-loader-gradient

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
      Row(
        v-else
        v-for="(computedItem, index) in computedItems"
        :key="index"
        :class="[{ 'c-pointer': computedItem.href, inactive: inactive.includes(index) }]"
        :item="items[index]"
        :rowIndex="index"
        :tableStyle="tableStyle"
        :page="Number(page)"
        :count="count"
        :computedItem="computedItem"
        :hasCheckbox="hasCheckbox"
        :isSelected="selected.includes(index)"
        :buttons="buttons"
        :localePath="localePath"
        @select="rowSelect(index)"
        @navigate="navigate(items[index])"
        @emit="buttonEmit"
        :filtersMenu="filtersMenu"
        :filtersAction="filtersAction"
        :isFilterMenuOpen="openMenus[index]"
        :toggleFilterMenu="() => toggleFilterMenu(index)"
        :handleMenuClose="() => handleMenuClose(index)"
        :menuId="'menu-anchor-' + index"
      )

  .table-pagination.flex.gap-10(v-if="isFooterShow")
    md-text-button.pagination-btn(
      :disabled="Number(page) === 1"
      @click="changePage('prev')") Previous
    md-text-button.pagination-btn(
      :disabled="items.length < count"
      @click="changePage('next')") Next
</template>

<script>
import Row from './row.vue'
import TableSelectForm from './table-select-form.vue'

import getButtons from './get-buttons'
import computeEntities from '@/helpers/render/compute-entities'
import PortalWrapper from '@/components/common/portal-wrapper.vue'
import getPopups from './get-popups'

export default {
  name: 'Table',
  components: {
    Row,
    TableSelectForm,
    PortalWrapper
  },
  props: {
    value: Array,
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
    items: Array,
    emptyMessage: {
      type: String,
      default: 'No matching records found'
    },
    count: {
      type: Number,
      default: 50
    }
  },
  data() {
    return {
      selected: [],
      isSelectFormOpen: false,
      selectForm: {
        type: null,
        count: 50
      },
      activeMenuIndex: null,
      openMenus: {}
    }
  },
  computed: {
    routeType() {
      const routeName = this.getRouteBaseName()
      if (routeName && routeName.includes('/companies/search/')) return '/companies/search/'
      else if (routeName && routeName.includes('/real-estate/search/')) return '/real-estate/search/'
      else if (routeName && routeName.includes('/connections/search/')) return '/connections/search/'
      return routeName
    },
    computedItems: ({ entityType, items, computedHeaders, routeType }) => {
      return computeEntities(entityType, { items, headers: computedHeaders }, routeType)
    },
    tableStyle() {
      const routeName = this.getRouteBaseName()
      const tableStyles = this.$store.state.tableStyle
      if (routeName === '/companies/details/{company_uri}/') return 'style-2'
      return tableStyles[this.routeType] || tableStyles['/companies/search/']
    },
    computedHeaders: ({ headers, $store, routeType, tableStyle }) => {
      const computedHeaders = headers || $store.state.headers[routeType]
      if (tableStyle === 'style-1') return computedHeaders.filter((a) => a.name !== '#')
      return computedHeaders
    },
    isAllSelected: ({ items, value }) => Boolean(items.length && items.length === value.length),
    isFooterShow: ({ isLoading, page, items, count }) =>
      isLoading ? false : page > 1 || (page === 1 && items?.length === count),
    hasCheckbox: ({ value }) => Array.isArray(value),
    buttons: ({ renderType }) => getButtons(renderType),
    filtersMenu: ({ renderType }) => getPopups(renderType)
  },
  watch: {
    items() {
      this.selected = []
    },
    selected() {
      this.$emit(
        'input',
        this.selected.map((index) => this.items[index])
      )
    },
    selectForm: {
      deep: true,
      handler(val) {
        this.$emit('selectForm', val)
      }
    }
  },
  methods: {
    checkboxSelect() {
      if (this.selectType === 'simple') this.setAll()
      else if (this.selectType === 'table-select-form')
        this.isSelectFormOpen = !this.isSelectFormOpen
    },
    setAll() {
      if (this.items.length !== this.selected.length)
        this.selected = this.items.map((e, index) => index)
      else if (this.isAllSelected) this.selected = []
    },
    selectFormApply({ type, count }) {
      if (['all-records', 'on-page'].includes(type))
        this.selected = this.items.map((e, index) => index)
      else if (type === 'first-records')
        this.selected = this.items.map((e, index) => index).slice(0, count)
      else if (type === null) this.selected = []
      this.selectForm = { type, count }
    },
    rowSelect(index) {
      if (this.selected.includes(index)) this.selected.splice(this.selected.indexOf(index), 1)
      else this.selected.push(index)
      this.selectForm.type = this.selected.length ? 'row-selected' : null
    },
    buttonEmit(btnKey, item) {
      const entity = this.$entities[this.entityType]
      const actions = {
        'add-to-watchlist': (item) => this.$setPopup('add-to-watchlist', [item]),
        'add-to-watchlistnew': (item) => this.$setPopup('add-to-watchlist', [item]),
        'track-changes': (item) => this.$setPopup('add-to-tracking', [item]),
        'track-changesnew': (item) => this.$setPopup('add-to-tracking', [item]),
        export: (item) => {
          this.$setTemporal({ type: 'row-selected', items: [item] })
          return this.$router.push(this.localePath(`/${entity.searchHref}/export/`))
        },
        'add-to-comparison': (item) =>
          this.$store.commit('comparison/addItems', [entity.getID(item)]),
        'edit-watchlist': (item) => this.$setPopup('edit-watchlist', item),
        'edit-existing-tracking': (item) => this.$setPopup('edit-tracking', [item]),
        'edit-new-tracking': (item) =>
          this.navigate({ href: `${this.$route.path}edit/${item.id}/` }),
        'upgrade-subscription': () => this.$router.push(this.localePath('/info/pricing/')),
        'downgrade-subscription': () => this.$router.push(this.localePath('/info/pricing/')),
        'cancel-subscription': (item) => this.$setPopup('cancel-subscription', item),
        delete: (item) =>
          this.$setPopup('remove', {
            type: this.renderType,
            entityType: this.entityType,
            items: [item]
          }),
        'delete-condition': (item) => this.$emit('delete', item)
      }
      const action = actions[btnKey]

      action(item)
    },
    filtersAction(action, item) {
      const actions = {
        'edit-watchlist': (item) => this.$setPopup('edit-watchlist', item),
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
            this.localePath(`/companies/details/${item.legal_entities.uri}`),
            '_blank',
            'noopener,noreferrer'
          )
        }
      }
      actions[action](item)
    },
    toggleFilterMenu(rowIndex) {
      this.$set(this.openMenus, rowIndex, !this.openMenus[rowIndex])
    },
    handleMenuClose(rowIndex) {
      this.$set(this.openMenus, rowIndex, false)
    },
    navigate({ href }) {
      if (href) this.$router.push(this.localePath(href))
    },
    changePage(type) {
      const user = this.$store.state.auth.user
      if (!user) return this.$setPopup('sign-in-to-proceed')

      const page = Number(this.page)
      const types = {
        prev: page === 1 ? 1 : page - 1,
        next: page + 1
      }

      this.$emit('changePage', types[type])
    }
  }
}
</script>
