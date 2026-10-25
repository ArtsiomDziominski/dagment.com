<template lang="pug">
.details-item.pb-30.flex.column
  .flex.a-center.gap-5.w-100.overflow-x-auto.pt-23.pb-5.pl-20.pr-20(:id="id")
    h2.mr-30.fz-25.fw-400 {{ config.name }}
    //- .flex.gap-5.ml-auto
    //-   vSelect(
    //-     v-if="config.types"
    //-     v-tooltip="'Select types to show'"
    //-     v-model="type"
    //-     size="small"
    //-     theme="white"
    //-     stable
    //-     single
    //-     icon="dataset"
    //-     :options="config.types"
    //-   )
    //-   vSelect(
    //-     v-if="config.relevance"
    //-     v-tooltip="'Select data relevance to show'"
    //-     v-model="relevance"
    //-     size="small"
    //-     theme="white"
    //-     stable
    //-     single
    //-     icon="timeline"
    //-     :options="relevances"
    //-   )
    //-   vSelect(
    //-     v-if="config.counts"
    //-     v-tooltip="'Select records to show'"
    //-     v-model="count"
    //-     size="small"
    //-     theme="white"
    //-     stable
    //-     single
    //-     :options="config.counts"
    //-     @change="() => (page = 1)"
    //-     :disabled="!showHiddenRecords"
    //-   )
    //-   vSelect(
    //-     v-if="currencies"
    //-     v-tooltip="'Select currency to show'"
    //-     v-model="currency"
    //-     size="small"
    //-     theme="white"
    //-     stable
    //-     single
    //-     icon="currency_exchange"
    //-     :options="currencies"
    //-   )
    //-   vSelect(
    //-     v-if="measures"
    //-     v-tooltip="'Select measure to show'"
    //-     v-model="measure"
    //-     size="small"
    //-     theme="white"
    //-     stable
    //-     single
    //-     :options="measures"
    //-   )
  .flex.column
    Chart.px-20.mb-20(
      v-if="config.chart"
      :labels="config.chart.labels"
      :datasets="config.chart.datasets"
      :options="config.chart.options"
    )
    .relative
      .w-100.overflow-x-auto
        table.horizontal-table
          thead
            tr
              th(v-for="header in computedConfig.headers") {{ header }}
          tbody
            tr(v-for="({ fields, dropdown }, index) in rows")
              td(v-for="td in fields")
                div(v-html="td")
              td(v-if="dropdown.length" width="1%")
                //- DetailsDropdown(:anchor="`${config.name}-anchor-${index}`" :options="dropdown")
          DetailsHiddenRecords(v-if="!showHiddenRecords" :fields="fieldsLength")

      md-filled-button.show-hidden-data-button(
        v-if="!showHiddenRecords"
        @click="$emit('showHiddenData')"
        v-tooltip="'Show hidden data'"
        :class="hasPagination ? 'has-pagination' : ''"
      )
        md-icon(slot="icon")
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M264-624h336v-96q0-50-35-85t-85-35q-50 0-85 35t-35 85h-72q0-80 56.23-136 56.22-56 136-56Q560-912 616-855.84q56 56.16 56 135.84v96h24q29.7 0 50.85 21.15Q768-581.7 768-552v384q0 29.7-21.16 50.85Q725.68-96 695.96-96H263.72Q234-96 213-117.15T192-168v-384q0-29.7 21.15-50.85Q234.3-624 264-624Zm0 456h432v-384H264v384Zm216.21-120Q510-288 531-309.21t21-51Q552-390 530.79-411t-51-21Q450-432 429-410.79t-21 51Q408-330 429.21-309t51 21ZM264-168v-384 384Z")
        | Show hidden data

      .table-pagination.flex.gap-5(v-if="hasPagination")
        vButton.btn(
          v-tooltip="'Previous page'"
          theme="white"
          :disabled="Number(page) === 1"
          @click="changePage('prev')"
        )
          vIcon(name="chevron_left")
        vButton(theme="white" :disabled="true") {{ page }}
        vButton.btn(
          v-tooltip="'Next page'"
          theme="white"
          :disabled="Number(count) - items.length >= 0"
          @click="changePage('next')"
        )
          vIcon(name="chevron_right")

  .div(v-show="false")
    nuxt-link(
      v-for="([name, href], index) in dropDownSeoLinks"
      :key="index"
      :to="localePath(href)"
    ) {{ name }}
</template>

<script>
import Chart from '@/components/common/chart.vue'
import renderDetailsItem from '@/helpers/render/details/render-details-item'
import DetailsDropdown from '@/components/pages/details/details-dropdown.vue'
import DetailsHiddenRecords from '@/components/pages/details/details-hidden-records.vue'

import getDetailsItems from '@/helpers/render/details/get-details-items'
import paramsMatching from './params-matching'

export default {
  name: 'DetailsItem',
  components: {
    Chart,
    DetailsDropdown,
    DetailsHiddenRecords
  },
  props: {
    detailsItemId: String,
    profile: Object,
    config: Object,
    isPurchased: Boolean,
    isAdvanced: Boolean
  },
  data() {
    return {
      page: 1,
      loadedItems: [],
      type: 'All',
      count: '10',
      currency: 'All',
      measure: 'All',
      relevance: 'All',
      relevances: ['Current', 'Historical', 'All']
    }
  },
  computed: {
    showHiddenRecords() {
      if (this.items.length < 10) return true
      return this.isAdvanced && this.isPurchased
    },
    hasPagination: ({ page, computedConfig, count }) =>
      page > 1 || computedConfig.items.length > Number(count),
    fieldsLength() {
      let length = this.rows[0]?.fields.length || 0
      if (this.rows[0]?.dropdown?.length) length++
      return length
    },
    measures() {
      if (!this.config.options) return null
      const { measures } = this.config.options
      if (!measures || !measures.length) return null
      return ['All', ...measures]
    },
    currencies() {
      if (!this.config.options) return null
      const { currencies } = this.config.options
      if (!currencies || !currencies.length) return null
      return ['All', ...currencies]
    },
    items() {
      const { name, items, headers, options } = this.config
      const relevances = ['Historical', 'Current']
      const relevanceIndex = relevances.indexOf(this.relevance)
      const values = [
        '<div class="material-symbols-rounded c-gray-1">close</div>',
        '<div class="material-symbols-rounded c-green">check</div>'
      ]
      let array = this.loadedItems.length ? this.loadedItems : [...items]

      if (this.type !== 'All') array = array.filter((a) => a.type === this.type)
      if (this.relevance !== 'All') array = array.filter((a) => a.is_current === relevanceIndex)

      const result = renderDetailsItem[name.toLowerCase()]({
        profile: this.profile,
        items: array,
        headers,
        relevances,
        values,
        options
      })
      return result
    },
    computedConfig() {
      const validIndexes = this.config.headers
        .map((a, index) => (this.items.some(({ fields }) => fields[index]) ? index : null))
        .filter((a) => a !== null)
      const headers = this.config.headers.filter((a, index) => validIndexes.includes(index))
      const items = this.items.map(({ fields, dropdown }) => {
        const filteredFields = fields.filter((a, index) => validIndexes.includes(index))
        return { fields: filteredFields, dropdown }
      })
      return { headers, items }
    },
    id() {
      return this.config.name.toLowerCase().replace(/\s/g, '-')
    },
    rows() {
      if (!this.showHiddenRecords) return this.computedConfig.items.slice(0, 5)
      // const start = (this.page - 1) * Number(this.count)
      // const end = this.page * Number(this.count)
      return this.computedConfig.items.slice(0, 10)
    },
    dropDownSeoLinks: ({ computedConfig, $util }) => {
      const options = Object.values(computedConfig.items)
        .filter((a) => a.dropdown)
        .map((a) => a.dropdown)
        .flat()
        .map(([name, href]) => href)
      return $util.unique(options).map((a) => [a, a])
    }
  },
  methods: {
    changePage(type) {
      if (!this.isPurchased) return this.$emit('showHiddenData')

      let page = this.page
      if (type === 'prev') page -= 1
      else if (type === 'next') page += 1

      const [paramType, paramDataKey, subtype] = paramsMatching[this.detailsItemId]

      this.$api('getLegalEntities', {
        params: {
          le_le_id: this.profile.legal_entities.id,
          arrays: paramType,
          [`count[type=${paramType}]`]: 11,
          [`page[type=${paramType}]`]: page
        }
      })
        .then(async (res) => {
          const profile = res.data[0]
          const data = await getDetailsItems(profile, { type: paramDataKey, subtype })
          this.loadedItems = data.items
        })
        .catch(() => (this.loadedItems = []))
        .finally(() => (this.page = page))
    }
  }
}
</script>
