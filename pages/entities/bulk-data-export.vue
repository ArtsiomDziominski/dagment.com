<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    TableConfigSidebar(
      type="bulk-data-export"
      :filters="filters"
      :selected="selected"
      :headersIds="headersIds"
      @save="$setPopup('save-export-settings', { data: selected, pageName: routeType })"
      @load="$setPopup('load-export-settings', routeType)"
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
        md-filled-button.h40.mr-auto(
          v-tooltip="'Download file'"
          :disabled="!previewEntities.length"
          @click="purchaseDownload"
        )
          md-icon(:style="'width: 20px; height: 20px;'" slot="icon")
            svg(xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="currentColor")
              path(d="M160-120v-80h640v80H160Zm320-160L280-480l56-56 104 104v-408h80v408l104-104 56 56-200 200Z")
          | Download
        vSelect.ml-30(
          v-tooltip="'Select data format'"
          v-model="format"
          size="small"
          theme="white"
          stable
          single
          :options="formats"
          icon="note"
          placeholder="Format"
        )
        vSelect(
          v-tooltip="'Select data separator'"
          v-show="format === 'CSV'"
          v-model="separator"
          size="small"
          theme="white"
          stable
          single
          :options="separators"
          placeholder="Data separator"
        )
        vSelect(
          v-tooltip="'Select number of records to download'"
          v-model="count"
          theme="white"
          stable
          single
          :disabled="!entities.length"
          :options="counts"
          placeholder="Number of records"
        )
      .px-22.pb-15.fw-700.color-dark-5 Preview

      client-only
        SimpleTable.w-100.overflow-x-auto(
          :headers="selected"
          :items="previewEntities"
          :loading="!previewEntities.length"
          @remove="select"
        )
          tr.preparing-row(v-if="isPreparing")
            td
              .flex.j-center.ws-nowrap
                div Preparing data...
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import SimpleTable from '@/components/common/simple-table.vue'
import TableConfigSidebar from '@/components/global/sidebar/menu/table-config.vue'
// import computeEntities from '@/helpers/render/compute-entities'

import renderEntities from '@/helpers/render/render-entities'
import downloadFile from '@/helpers/logic/download-file/download-file'

// import mockData from '@/helpers/data/mock/mock-legal-entities'
// import mockData from '@/helpers/data/mock/mock-different-legal-entities'

const computeRoute = (getRouteBaseName, from) => {
  const breadcrumbs = {
    '/companies/search/': {
      name: 'Search',
      href: '/companies/search/'
    },
    '/companies/lists/{list_number}/': {
      name: 'Lists',
      href: '/companies/lists/'
    },
    '/companies/monitoring/updates/': {
      name: 'Monitoring',
      href: '/companies/monitoring/updates/'
    },
    '/companies/history/browsing/': {
      name: 'History',
      href: '/companies/history/browsing/'
    }
  }
  const routeFromName = getRouteBaseName(from)
  const routeType = breadcrumbs[routeFromName] ? routeFromName : '/companies/search/'
  return { breadcrumb: breadcrumbs[routeType], routeType }
}
const computeCounts = ({ count, $util, temporalType }) => {
  const counts = ['50', '100', '500', '1000', '3000', '10000']
  if (!counts.includes(count)) counts.push(count)
  counts.sort((a, b) => Number(a) - Number(b))
  return $util
    .unique(counts)
    .map((a) =>
      ['on-page', 'row-selected', 'first-records'].includes(temporalType) &&
      Number(a) > Number(count)
        ? { id: a, name: a, disabled: true }
        : { id: a, name: a }
    )
}

export default {
  name: 'BulkDataExport',
  components: { Sidebar, Breadcrumbs, SimpleTable, TableConfigSidebar },
  async asyncData({ store, from, getRouteBaseName, $util }) {
    const { breadcrumb, routeType } = computeRoute(getRouteBaseName, from)
    const temporal = store.state.temporal
    const output = {
      breadcrumbs: [
        {
          name: 'Companies',
          title: 'Search companies',
          href: '/companies/search/'
        },
        // breadcrumb,
        'Company data export'
      ],
      isPreparing: false,
      menuKeysOrder: [],
      routeType,
      format: 'CSV',
      formats: ['CSV', 'XLSX', 'JSON', 'XML'],
      separator: 'tab',
      separators: [
        {
          id: ',',
          name: ','
        },
        {
          id: 'tab',
          name: 'Tab'
        },
        {
          id: '|',
          name: '|'
        }
      ],
      selected: []
    }

    output.temporalType = temporal.type
    output.filters = await store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
    output.count = temporal.count || '50'
    output.counts = computeCounts({ count: output.count, $util, temporalType: output.temporalType })
    output.params = temporal.params

    return output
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
    readyForExport: ({ $store }) => $store.state['bulk-data-export'].readyForExport,
    headersIds: ({ selected }) => selected.map((a) => a.id),
    entities: ({ $store }) => {
      const temporal = $store.state.temporal
      if (temporal.items) return temporal.items
      return $store.state.search.cache.legal_entity || []
    },
    previewEntities: ({ entities, headersIds }) =>
      renderEntities(entities.slice(0, 10), headersIds),
    exportSettings: ({ $store }) => $store.state.exportSettings
  },
  watch: {
    readyForExport(val) {
      if (val) this.download()
    },
    exportSettings(val) {
      this.selected = val
    }
  },
  created() {
    this.setDefaultHeaders()
  },
  destroyed() {
    this.$store.commit('temporal/clear')
    this.$store.commit('setExportSettings', null)
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    purchaseDownload() {
      const quantity = this.count
      this.$setPopup('purchase-confirmation', {
        data: {
          quantity
        },
        productName: 'Bulk data export: Basic company profile',
        text: `<div>You are going to download <strong>${quantity}</strong> records. <strong>{credits}</strong> credits will be deducted from your account.</div>`
      })
    },
    setDefaultHeaders() {
      const prefixes = {
        'Basic data': {
          prefix: 'LE'
        },
        Capital: {
          key: 'legal_entities.shares',
          prefix: 'SH'
        },
        Contacts: {
          key: 'legal_entities.contacts',
          prefix: 'CT'
        },
        Identifiers: {
          key: 'identifiers',
          prefix: 'ID'
        },
        Members: {
          key: 'legal_entities.members',
          prefix: 'MB'
        }
      }
      this.selected = [
        ...this.$store.state.headers[
          this.routeType === '/companies/history/browsing/' ? '/companies/search/' : this.routeType
        ]
      ].map(({ name, id }) => {
        const key =
          Object.keys(prefixes).find((key) => id.includes(prefixes[key].key)) || 'Basic data'
        const prefix = prefixes[key].prefix
        return {
          name: `${prefix}: ${name}`,
          id
        }
      })
    },
    select({ id, name }) {
      if (this.headersIds.includes(id)) this.selected = this.selected.filter((a) => a.id !== id)
      else this.selected.push({ id, name })
      this.arrangeHeaders()
    },
    selectAll(headers) {
      this.selected = [...headers]
    },
    arrangeHeaders() {
      const keys = this.menuKeysOrder
      const basicDataIndex = keys.indexOf('basic_data')
      const headers = [...this.selected]

      headers.sort((a, b) => {
        let aKeyIndex = keys.findIndex((key) => a.id.includes(key))
        if (aKeyIndex === -1) aKeyIndex = basicDataIndex

        let bKeyIndex = keys.findIndex((key) => b.id.includes(key))
        if (bKeyIndex === -1) bKeyIndex = basicDataIndex

        return aKeyIndex - bKeyIndex
      })

      this.selectAll(headers)
    },
    async download() {
      this.isPreparing = true
      const separator = this.separator === 'tab' ? '\t' : this.separator
      const headersNames = ['#', ...this.selected.map((a) => a.name)]
      const { entities, computedEntities } = await this.prepareEntities({
        temporalType: this.temporalType,
        count: Number(this.count),
        headersIds: this.headersIds,
        routeType: this.routeType
      })
      const options = {
        format: this.format.toLowerCase(),
        separator,
        entityType: this.$entity().types,
        routeName: '/companies/export/'
      }

      downloadFile(
        {
          headersNames,
          headersIds: this.headersIds,
          entities,
          computedEntities
        },
        options
      )
      this.isPreparing = false
      this.$store.commit('bulk-data-export/setReady', false)
    },
    async prepareEntities({ temporalType, count, headersIds, routeType }) {
      const params = this.params || {}
      let entities

      if (['on-page', 'row-selected'].includes(temporalType))
        entities = this.entities.slice(0, count)
      else if ([null, 'first-records'].includes(temporalType)) {
        if (this.entities.length < count) {
          entities = await this.getEntities(routeType, { count, ...params })
        } else entities = this.entities.slice(0, count)
      } else if (temporalType === 'all-records') {
        entities = await this.getEntities(routeType, { count: 10000, ...params })
      }

      const computedEntities = renderEntities(entities, headersIds, 'download').map((a, index) => [
        index + 1,
        ...a.map((b) => (b === null ? '' : b))
      ])

      return { entities, computedEntities }
    },
    async getEntities(routeType, params) {
      if (routeType === '/companies/search/') {
        return await this.$api('getLegalEntities', {
          params
        }).then((res) => res.data)
      } else if (routeType === '/companies/lists/{list_number}/') {
        return await this.$api('getWatchlistObjects', {
          params
        }).then((res) => res.data)
      } else if (routeType === '/companies/monitoring/updates/') {
        return await this.$api('getExistingTrackings', {
          params: {
            type: 'legal_entity',
            status: 'active,inactive',
            ...params
          }
        }).then((res) => res.data)
      } else if (routeType === '/companies/history/browsing/') {
        return await this.$api('getBrowsingHistory', {
          params: {
            subtypes: 'legal_entity',
            sort: '-created_at',
            ...params
          }
        }).then((res) => res.data)
      }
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
md-icon.upgrate-icon {
  --md-icon-size: 40px !important;
}
</style>
