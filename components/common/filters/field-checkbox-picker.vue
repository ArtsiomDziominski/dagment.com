<template lang="pug">
  div.field-checkbox-picker
    div.field-checkbox-picker-item(v-for="filter in filtersComputed" :key="getFilterId(filter)")
      .flex.a-center.j-between(
        :key="`text-${getFilterId(filter)}-${getFilterName(filter)}`"
      )
        label.h-40.flex.a-center.ml--15.w-content.fz-14.ws-nowrap.pr-10.text-ellipsis.overflow-hidden.flex-1(:style="'cursor: pointer'")
          md-checkbox.tracking-checkbox.flex-shrink-0(
            :checked="getChecked(filter)"
            :style="'min-width: 18px'"
            touch-target="wrapper"
            :disabled="disabled"
            @click.stop="selectCheckbox(filter)"
          )
          span.flex.text-ellipsis.overflow-hidden(
            :ref="`text-${getFilterId(filter)}-${getFilterName(filter)}`"
            v-tooltip="getTooltipText(filter)"
            style="display: flex; width: 100%;"
          )
            span(v-for="(column, index) in getTableColumns()" :key="column.id" :class="column.class" :style="column.style")
              | {{ getFilterValue(filter, column.id) }}
    div(v-if="(moreCount > 0)")
      md-text-button(
        @click="setPopup()"
      ) + {{ moreCount }} more
</template>

<script>
export default {
  name: 'FieldCheckboxPicker',
  props: {
    value: {
      type: Array,
      default: () => []
    },
    field: {
      type: Object,
      default: () => ({})
    },
    config: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      filters: [],
      truncatedElementsTooltip: {}
    }
  },
  mounted() {
    const url = this.field?.optionsSource?.url
    const data = this.field?.optionsSource?.data || {}
    const options = this.field?.options || []
    // TODO Temporary
    if (url) {
      this.$api(url, data)
        .then(() => {})
        .catch(() => {})
      this.filters = [...options]
    } else this.filters = options
  },
  computed: {
    moreCount({ filtersComputed, field }) {
      const options = field?.popup?.options || field?.options || []
      return (options.length || filtersComputed.length) - 5
    },
    filtersComputed({ filters }) {
      const tableColumns = this.getTableColumns()

      // If tableColumns are not defined, return all filters
      if (!tableColumns.length) {
        return filters
      }

      // Filter the filters, keeping only those that have data for the keys defined in tableColumns
      return filters
        .filter((filter) => {
          // Check if the filter has at least one value for the keys specified in tableColumns
          return tableColumns.some((column) => {
            return (
              filter.hasOwnProperty(column.id) &&
              filter[column.id] !== null &&
              filter[column.id] !== undefined &&
              filter[column.id] !== ''
            )
          })
        })
        .map((filter) => {
          const filteredFilter = {}

          // Add only the properties that exist in tableColumns
          tableColumns.forEach((column) => {
            if (filter.hasOwnProperty(column.id)) {
              filteredFilter[column.id] = filter[column.id]
            }
          })

          // Copy all the remaining properties from the original filter
          // This ensures that additional fields (name, title, label, total_records, count, etc.) are preserved
          Object.keys(filter).forEach((key) => {
            if (!filteredFilter.hasOwnProperty(key)) {
              filteredFilter[key] = filter[key]
            }
          })

          return filteredFilter
        })
    }
  },
  methods: {
    // Get tableColumns from field
    getTableColumns() {
      return this.field?.tableColumns || []
    },

    // Get the value from a filter by a specific key
    getFilterValue(filter, key) {
      return filter[key] || ''
    },

    // Universal method for getting the filter name (for compatibility)
    getFilterName(filter) {
      const tableColumns = this.getTableColumns()

      // If tableColumns exist, use the value from the first key in tableColumns
      if (tableColumns.length > 0) {
        const firstColumn = tableColumns[0]
        if (filter.hasOwnProperty(firstColumn.id)) {
          return filter[firstColumn.id]
        }
      }

      // Fallback to standard fields if tableColumns are not defined or no value is found
      return filter.name || filter.title || filter.label || filter.value || filter.id || 'Unknown'
    },

    // Universal method for getting the filter ID
    getFilterId(filter) {
      return filter.id || filter.name || filter.title || filter.label || 'unknown'
    },

    getTooltipText(item) {
      const refName = `text-${this.getFilterId(item)}-${this.getFilterName(item)}`
      return this.truncatedElementsTooltip[refName] ? this.getFilterName(item) : ''
    },
    selectCheckbox(filter) {
      let newValue = []
      if (this.value.find(v => v.id === filter.id)) newValue = this.value.filter(v => v.id !== filter.id)
      else newValue = [ ...this.value, filter ]
      this.$emit('input', newValue)
    },
    getChecked(filter) {
      const filterId = this.getFilterId(filter)
      return this.value.find((item) => this.getFilterId(item) === filterId)
    },
    setPopup() {
      const popup = this.field?.popup || {}
      const options = popup?.options || this.field?.options || []
      const headers = popup?.tableColumns || []
      
      console.log('field-checkbox-picker setPopup:', {
        popup,
        tableColumns: popup?.tableColumns,
        headers,
        field: this.field
      })
      
      this.$setPopup('dataset-filters', {
        title: popup.title,
        placeholder: popup.searchPlaceholder,
        items: options || [],
        headers: headers,
        filtersApiKey: this.config.id,
        entityType: this.$entity().type,
        field: this.field,
        params: {
          isFieldRecords: !!this.field?.popup?.isFieldRecords,
          isFieldAvailability: !!this.field?.popup?.isFieldAvailability,
          isSortable: true
        },
        save: (filters) => {
          filters.forEach((filter) => this.selectCheckbox(filter))
        }
      })
    }
  }
}
</script>

<style scoped>
.field-checkbox-picker {
  display: flex;
  flex-direction: column;
}

.field-checkbox-picker-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.total_records {
  font-size: 12px;
}
</style>
