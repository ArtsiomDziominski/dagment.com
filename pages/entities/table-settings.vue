<template lang="pug">
.flex
  Sidebar
    TableConfigSidebar(
      type="table-settings"
      :filters="filters"
      :selected="headers"
      :headersIds="headersIds"
      @save="$setPopup('save-table-settings', { data: headers, pageName: routeType, style })"
      @load="$setPopup('load-table-settings', routeType)"
      @clear="setDefaultHeaders"
      @select="select"
      @selectAll="selectAll"
      @changeMenuOrder="menuKeysOrder = $event"
      @dragend="arrangeHeaders"
    )

  .grow.overflow-x-auto
    .bg-light-1.rounded-2xl.overflow-hidden
      Breadcrumbs.mb-30(:list="breadcrumbs")

      .flex.gap-10.w-100.overflow-x-auto.mb-15.a-start.pr-20.pl-20.pt-7
        nuxt-link(:to="localePath('/companies/search/')")
          md-outlined-button(
            v-tooltip="'Back to results'"
          )
            md-icon(slot="icon")
              svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z")
            | Back to results
        md-outlined-button.mr-auto(
          v-tooltip="'Cancel changes'"
          @click="setDefaultHeaders"
        )
          md-icon(slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="m339-288 141-141 141 141 51-51-141-141 141-141-51-51-141 141-141-141-51 51 141 141-141 141 51 51ZM480-96q-79 0-149-30t-122.5-82.5Q156-261 126-331T96-480q0-80 30-149.5t82.5-122Q261-804 331-834t149-30q80 0 149.5 30t122 82.5Q804-699 834-629.5T864-480q0 79-30 149t-82.5 122.5Q699-156 629.5-126T480-96Zm0-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z")
          | Cancel changes
        vSelect.ml-30(
          v-tooltip="'Select table style'"
          :value="style"
          size="small"
          theme="white"
          stable
          single
          :options="styles"
          @change="setStyle"
          :hasSelectedOption="false"
          :selected="styles.findIndex(s => s.id === style)"
          placeholder='Table style'
        )
        vSelect(
          v-tooltip="'Select number of records to preview'"
          v-model="count"
          size="small"
          theme="white"
          stable
          single
          :options="['10', '50', '100']"
          placeholder='Number of records'
        )
      .px-22.pb-15.fw-700.color-dark-5 Preview

      client-only
        SimpleTable.w-100.overflow-x-auto(
          :tableStyle="style"
          :headers="headers"
          :items="computedEntities"
          :loading="!computedEntities.length && routeFromName !== '/companies/lists/'"
          @update="selectAll"
          @remove="select"
        )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import SimpleTable from '@/components/common/simple-table.vue'
import TableConfigSidebar from '@/components/global/sidebar/menu/table-config.vue'

import detaultHeaders from '@/helpers/data/default-headers/default-headers.js'
import renderEntities from '@/helpers/render/render-entities'
import legalEntityHeaders from '@/helpers/data/table-headers/legal-entity'

const computeRoute = (getRouteBaseName, from) => {
  const routeFromName = getRouteBaseName(from)
  const breadcrumbs = {
    '/companies/search/': {
      name: 'Search',
      href: '/companies/search/'
    },
    '/companies/lists/': {
      name: 'Lists',
      href: '/companies/lists/'
    },
    '/companies/monitoring/updates/': {
      name: 'Monitoring',
      href: '/companies/monitoring/updates/'
    }
  }
  let routeType

  if (['/companies/lists/', '/companies/lists/{list_number}/'].includes(routeFromName)) {
    routeType = '/companies/lists/'
  } else routeType = breadcrumbs[routeFromName] ? routeFromName : '/companies/search/'

  return { breadcrumb: breadcrumbs[routeType], routeType }
}

export default {
  name: 'TableSettings',
  components: { Sidebar, Breadcrumbs, SimpleTable, TableConfigSidebar },
  async asyncData({ store, from, getRouteBaseName }) {
    await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    const { breadcrumb, routeType } = computeRoute(getRouteBaseName, from)
    const routeFromName = getRouteBaseName(from)

    return {
      routeFromName,
      breadcrumbs: [
        {
          name: 'Companies',
          title: 'Search companies',
          href: '/companies/search/'
        },
        // breadcrumb,
        'Company table settings'
      ],
      count: '10',
      routeType,
      menuKeysOrder: [],
      styles: [
        {
          id: 'style-1',
          name: 'Style 1'
        },
        {
          id: 'style-2',
          name: 'Style 2'
        }
      ]
    }
  },
  head() {
    return {
      meta: [
        {
          name: 'robots',
          content: 'noindex'
        }
      ]
    }
  },
  computed: {
    style: ({ $store, routeType }) => $store.state.tableStyle[routeType],
    headers: ({ $store, routeType }) => $store.state.headers[routeType],
    filters: ({ $store }) => $store.state.search.resFilters.legal_entity,
    headersIds: ({ headers }) => headers.map((a) => a.id),
    entities: ({ $store, routeFromName }) => {
      if (routeFromName === '/companies/lists/') return []

      const temporal = $store.state.temporal
      if (temporal.items) return temporal.items
      return $store.state.search.cache.legal_entity || []
    },
    computedEntities: ({ entities, headersIds, count }) =>
      renderEntities(entities, headersIds).slice(0, Number(count))
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    setDefaultHeaders() {
      const config = detaultHeaders['/companies/search/']
      this.selectAll(config.map((a) => ({ id: legalEntityHeaders[a], name: a })))
    },
    setStyle(style) {
      this.$cookie.set(`table-settings-style:${this.routeType}`, style)
      this.$store.commit('setTableStyle', { style, pageName: this.routeType })
    },
    select({ id, name }) {
      if (this.headers.find((a) => a.id === id))
        this.selectAll(this.headers.filter((a) => a.id !== id))
      else this.selectAll([...this.headers, { id, name }])
      this.arrangeHeaders()
    },
    selectAll(headers) {
      this.$cookie.set(
        `table-settings:${this.routeType}`,
        Object.fromEntries(headers.map(({ id, name }) => [name, id]))
      )
      this.$store.commit('setHeaders', {
        headers,
        pageName: this.routeType
      })
    },
    arrangeHeaders() {
      const keys = this.menuKeysOrder
      const basicDataIndex = keys.indexOf('basic_data')
      const headers = [...this.headers]

      headers.sort((a, b) => {
        let aKeyIndex = keys.findIndex((key) => a.id.includes(key))
        if (aKeyIndex === -1) aKeyIndex = basicDataIndex

        let bKeyIndex = keys.findIndex((key) => b.id.includes(key))
        if (bKeyIndex === -1) bKeyIndex = basicDataIndex

        return aKeyIndex - bKeyIndex
      })

      this.selectAll(headers)
    }
  }
}
</script>

<style scoped>
h1 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
md-outlined-button {
  --md-outlined-button-label-text-color: var(--color-gray-5);
  --md-outlined-button-hover-label-text-color: var(--color-gray-5);
  --md-outlined-button-pressed-label-text-color: var(--color-gray-5);
  --md-outlined-button-focus-label-text-color: var(--color-gray-5);
  --md-outlined-button-icon-color: var(--color-gray-5);
  --md-outlined-button-icon-size: 20px;
  --md-outlined-button-hover-icon-color: var(--color-gray-5);
  --md-outlined-button-pressed-icon-color: var(--color-gray-5);
  --md-outlined-button-focus-icon-color: var(--color-gray-5);
}
</style>
