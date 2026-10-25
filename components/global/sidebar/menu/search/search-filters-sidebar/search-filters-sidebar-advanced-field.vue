<template lang="pug">
  div.advanced-field {{ field }}
</template>

<script>
import PortalWrapper from '~/components/common/portal-wrapper.vue'
import DatepickerWithSelect from '~/components/global/sidebar/menu/search/search-filters-sidebar/components/datepicker-with-select.vue'
import { formatDateByPattern } from '~/helpers/date'

export default {
  name: 'SearchFiltersSidebarAdvancedField',
  components: { DatepickerWithSelect, PortalWrapper },
  props: {
    value: [String, Number, Boolean, Array, Object],
    availability: {
      type: String,
      required: true
    },
    field: {
      type: Object,
      required: true
    },
    isFieldDisabled: {
      type: Boolean,
      required: false,
      default: false
    },
    config: {
      type: Object,
      required: false,
      default: () => ({})
    },
    entityType: {
      type: String,
      required: false,
      default: 'legal_entity'
    },
    breadcrumbs: {
      type: Array,
      required: false,
      default: () => []
    },
    filterSelected: {
      type: Array,
      required: false,
      default: () => []
    }
  },
  data() {
    return {
      componentCache: {},
      customDateRange: {
        from: null,
        to: null
      },
      dynamicOptions: [],
      loadingOptions: false,
      isSubFilters: false
    }
  },
  computed: {
    computedOptions() {
      // If there is optionsSource, use dynamically loaded options
      if (this.field.optionsSource && this.dynamicOptions.length > 0) {
        return this.dynamicOptions
      }

      // Otherwise use static options and format them
      const staticOptions = this.field.options || []
      return staticOptions.map((item) => {
        const { id, type, name, type_name, matching_records, total_records } = item

        // Form the name with HTML markup for styling
        let displayName = type_name || name || type || id
        let recordsHtml = ''

        if (matching_records !== undefined && total_records !== undefined) {
          recordsHtml = `<span class="fz-10 ml-15 selected-item-invisible">${matching_records} of ${total_records}</span>`
        }

        return {
          id: type || id,
          name: `<div class="flex j-between w-100 ws-nowrap">${displayName}${recordsHtml}</div>`,
          type: type || id,
          type_name: type_name || name,
          matching_records: matching_records || 0,
          total_records: total_records || 0
        }
      })
    },
    filterSelectedAvailability() {
      if (!this.filterSelected || !Array.isArray(this.filterSelected)) return null
      return this.filterSelected.find((f) => f.availability === this.availability) || null
    },
    showSubFilters() {
      return (
        this.isSubFilters &&
        this.field.subFilters &&
        this.field.subFilters.length > 0 &&
        (this.field.type === 'checkbox' || this.field.type === 'availability')
      )
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.setupDatepickerPositioning()
      // Load options if there is optionsSource
      if (this.field.optionsSource) {
        this.loadOptions()
      }
    })
    this.isSubFilters = this.availability === 'is_any_of'
  },
  beforeDestroy() {
    this.removeDatepickerPositioning()
    if (this.observer) this.observer.disconnect()
  },
  methods: {
    checkSubFieldDisabled(subField) {
      if (
        subField.excludeFromOtherAvailability &&
        this.filterSelected &&
        Array.isArray(this.filterSelected)
      ) {
        return this.filterSelected.some((filterObj) => {
          // Check if the field is selected in a different availability type
          if (filterObj.availability && filterObj.availability !== this.availability) {
            // Check if the field value is selected in that availability type

            return (
              filterObj[subField.id] &&
              ((Array.isArray(filterObj[subField.id]) && filterObj[subField.id].length > 0) ||
                (!Array.isArray(filterObj[subField.id]) && filterObj[subField.id]))
            )
          }
          return false
        })
      }
      return this.isFieldDisabled
    },

    async loadOptions() {
      if (!this.field.optionsSource || this.loadingOptions) return

      this.loadingOptions = true

      try {
        const { url, params = {}, data = {} } = this.field.optionsSource

        const requestParams = {
          ...params,
          ...data.params
        }

        const response = await this.$api(url, {
          params: requestParams
        })

        if (response && response.data) {
          // Transform data to the required format using matching_records and total_records
          this.dynamicOptions = response.data.map((item) => {
            const { id, type, name, type_name, matching_records, total_records } = item

            // Form the name with HTML markup for styling
            let displayName = type_name || name || type || id
            let recordsHtml = ''

            if (matching_records !== undefined && total_records !== undefined) {
              recordsHtml = `<span class="fz-10 ml-15 selected-item-invisible">${matching_records} of ${total_records}</span>`
            }

            return {
              id: type || id,
              name: `<div class="flex j-between w-100 ws-nowrap">${displayName}${recordsHtml}</div>`,
              type: type || id,
              type_name: type_name || name,
              matching_records: matching_records || 0,
              total_records: total_records || 0
            }
          })
        }
      } catch (error) {
        console.error('Error loading options:', error)
        this.dynamicOptions = []
      } finally {
        this.loadingOptions = false
      }
    },

    importComponent(component) {
      if (!component) return null

      if (this.componentCache[component]) {
        return this.componentCache[component]
      }

      const componentLoader = () =>
        import(`@/components${component}`)
          .then((module) => {
            return module
          })
          .catch((error) => {
            console.log(error)
            return null
          })

      this.componentCache[component] = componentLoader
      return componentLoader
    },

    inputAvailability() {
      const filterAvailability = this.filterSelectedAvailability?.availability
        ? String(this.filterSelectedAvailability.availability)
        : this.filterSelectedAvailability?.availability
      if (this.availability && filterAvailability === this.availability) return

      this.emitAvailability()
      if (
        !filterAvailability &&
        this.config.filters
          .find((f) => f.id === this.availability)
          .subFilters?.find((s) => s.id === '_dates')
      ) {
        this.$emit('input', {
          value: {
            id: 'dates_full',
            name: 'Exact date'
          },
          id: '_dates'
        })
      }
    },

    emitAvailability() {
      this.$emit('input', { value: this.availability, id: 'availability' })
    },

    inputDatepickerWithSelect(value) {
      this.inputAvailability()
      this.$emit('input', value)
    },

    inputDate(value, format) {
      this.inputAvailability()
      this.$emit('input', {
        id: this.field.id,
        value: formatDateByPattern(value, format?.format || 'yyyy-MM-dd')
      })
    },

    inputComponent(value) {
      this.inputAvailability()
      this.$emit('input', value)
    },

    handleComponentEvent(eventName) {
      const eventConfig = this.field.events?.[eventName]
      if (eventConfig) {
        if (eventConfig.track) {
          // Track event
          this.$emit('track', {
            event: eventConfig.track,
            payload: eventConfig.payload || {}
          })
        }
      }
    },

    getFieldValue(field) {
      return this.value
    },

    getSubFieldValue(subField) {
      // For fields with ID starting with : (e.g. :from, :to)
      // check both as a regular field and with prefix :
      const directValue = this.value?.[subField.id]
      if (directValue !== undefined) {
        return directValue
      }

      // If not found directly, try to find by ID without :
      const idWithoutColon = subField.id.startsWith(':') ? subField.id.substring(1) : subField.id
      return this.value?.[idWithoutColon]
    },

    setSubFilter(subField, payload) {
      this.$emit('input', payload)
    },

    // Date range methods
    selectDateRange(rangeValue) {
      this.inputAvailability()
      this.$emit('input', rangeValue)
    },

    isDateRangeSelected(rangeValue) {
      if (!this.value) return false
      return JSON.stringify(this.value) === JSON.stringify(rangeValue)
    },

    getCustomDateFrom() {
      return this.customDateRange.from
    },

    getCustomDateTo() {
      return this.customDateRange.to
    },

    setCustomDateFrom(date) {
      this.customDateRange.from = date
      this.updateCustomDateRange()
    },

    setCustomDateTo(date) {
      this.inputAvailability()
      this.customDateRange.to = date
      this.updateCustomDateRange()
    },

    updateCustomDateRange() {
      if (this.customDateRange.from && this.customDateRange.to) {
        this.$emit('input', {
          from: this.customDateRange.from,
          to: this.customDateRange.to
        })
      }
    },

    // Modifier methods
    getModifierValue(modifier) {
      return this.value?.[modifier]
    },

    getModifierOptions(modifier) {
      // This would typically come from the field configuration
      // For now, return basic options
      return [
        { id: 'is_any_of', name: 'is_any_of' },
        { id: 'is_all_of', name: 'is_all_of' }
      ]
    },

    setModifier(modifier, value) {
      const currentValue = this.value || {}
      const newValue = {
        ...currentValue,
        [modifier]: value
      }
      this.$emit('input', newValue)
    },

    getSubFieldsForModifiers() {
      // Return the actual filter fields that should be shown based on modifiers
      // This would be determined by the field configuration
      return this.field.filters || []
    },

    setupDatepickerPositioning() {
      document.addEventListener('click', this.handleDatepickerClick)
      this.observeDatepickerCalendar()
    },

    removeDatepickerPositioning() {
      document.removeEventListener('click', this.handleDatepickerClick)
    },

    handleDatepickerClick(event) {
      if (event.target.closest('.vdp-datepicker')) {
        this.$nextTick(() => {
          this.positionDatepicker(event.target.closest('.vdp-datepicker'))
        })
      }
    },

    observeDatepickerCalendar() {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.type === 'childList') {
            mutation.addedNodes.forEach((node) => {
              if (node.classList && node.classList.contains('vdp-datepicker__calendar')) {
                this.positionDatepicker(node.closest('.vdp-datepicker'))
              }
            })
          }
        })
      })

      observer.observe(document.body, {
        childList: true,
        subtree: true
      })

      this.observer = observer
    },

    positionDatepicker(datepickerElement) {
      if (!datepickerElement) return

      const inputElement = datepickerElement.querySelector('input')
      if (!inputElement) return

      const rect = inputElement.getBoundingClientRect()
      const calendar = datepickerElement.querySelector('.vdp-datepicker__calendar')

      if (calendar) {
        calendar.style.position = 'fixed'
        calendar.style.top = `${rect.bottom + 8}px`
        calendar.style.left = `${rect.left}px`
        calendar.style.zIndex = '9999'
      }
    },

    toggleSubFilters() {
      if (this.isFieldDisabled) return
      this.isSubFilters = !this.isSubFilters
      if (['is_known', 'is_unknown'].includes(this.availability)) this.emitAvailability()
    },

    preventCheckboxToggle(event) {
      if (!['is_known', 'is_unknown'].includes(this.availability)) {
        event.preventDefault()
        event.stopPropagation()

        // Close if at least one filter is selected
        if (this.value) this.emitAvailability()
        else this.isSubFilters = !this.isSubFilters
      } else this.emitAvailability()
    },

    inputSelect(event) {
      this.inputAvailability()

      let valueSelected = event
      if ((Array.isArray(event) && event.length) || (!Array.isArray(event) && event))
        valueSelected = event
      else valueSelected = null

      this.$emit('input', { value: valueSelected, id: this.field.id })
    },

    handleInput(event) {
      this.inputAvailability()
      this.$emit('input', { value: event, id: this.field.id })
    }
  }
}
</script>

<style scoped>
.field-label {
  color: #333;
  margin-bottom: 8px;
}

.date-option {
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.date-option:hover {
  background-color: #f0f0f0;
}

.custom-date-range {
  margin-top: 12px;
}

.modifiers {
  margin-bottom: 12px;
}

.field-content {
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sub-filters {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sub-filters-row {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.modifier-fields-row {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  margin-bottom: 16px;
}

.tracking-checkbox {
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
}
</style>
