<template lang="pug">
.flex.gap-10
  Sidebar
    ComparisonSidebar(:headers="headers" @select="select" @selectAll="selectAll")

  .grow.overflow-x-auto
    //- Breadcrumbs.mb-30(:list="breadcrumbs")

    .bg-light-1.rounded-2xl
      .px-22.pt-28
        h1.page-container-title Comparison
        .flex.gap-10.w-100.overflow-x-auto.mb-24
          vButton.mr-auto(v-tooltip="'Download file'" icon="download" theme="blue" @click="download") Download
          vSelect.ml-30(
            v-tooltip="'Select format/extension'"
            v-model="format"
            size="small"
            theme="white"
            stable
            single
            :options="formats"
            icon="note"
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
          )

      ComparisonTable(:entities="entities" :profilesCount="profiles.length")
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import ComparisonSidebar from '@/components/global/sidebar/menu/comparison/comparison-sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import ComparisonTable from './comparison-table.vue'

import downloadFile from '@/helpers/logic/download-file/download-file'

import { computeComparison } from './compute-comparison'
import { computeValue } from './compute-value'

export default {
  name: 'Comparison',
  components: { Sidebar, ComparisonSidebar, Breadcrumbs, ComparisonTable },
  async asyncData({ $api, from, store, getRouteBaseName }) {
    const ids = store.state.comparison.items
    const profiles = await $api('getLegalEntities', {
      params: {
        le_le_id: ids.join('|'),
        arrays: 'le_legal_entities|le_shares'
      }
    })
      .then((res) => res.data)
      .catch(() => {})
    const pages = {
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
    let routeFromName = getRouteBaseName(from)

    if (!pages[routeFromName]) routeFromName = '/companies/search/'

    return {
      profiles,
      headers: [],
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        pages[routeFromName],
        'Comparison'
      ],
      format: 'CSV',
      separator: 'tab',
      formats: ['CSV', 'XLSX', 'JSON', 'XML'],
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
      ]
    }
  },
  computed: {
    entities: ({ profiles, headers }) => computeComparison(profiles, headers)
  },
  methods: {
    select({ id, name, key }) {
      if (this.headers.find((a) => a.id === id))
        this.headers = this.headers.filter((a) => a.id !== id)
      else this.selectAll([...this.headers, { id, name, key }])
    },
    selectAll(headers) {
      this.headers = [...headers]
    },
    download() {
      const separator = this.separator === 'tab' ? '\t' : this.separator
      const headersNames = this.headers.map((a) => a.name)
      const headersIds = this.headers.map((a) => a.id)
      const computedEntities = this.computeEntities(this.profiles, headersNames)
      const options = {
        format: this.format.toLowerCase(),
        separator,
        entityType: 'legal_entities',
        routeName: '/companies/comparison/'
      }
      downloadFile(
        {
          headersNames,
          headersIds,
          entities: this.profiles,
          computedEntities
        },
        options
      )
    },
    computeEntities(profiles, headersNames) {
      const result = []
      for (const entity of profiles) {
        result.push(headersNames.map((header) => computeValue(entity, header, 'download')))
      }
      return result
    }
  }
}
</script>
