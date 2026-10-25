<template lang="pug">
  div.advanced-field
    // Select field
    vSelect(
      v-if="field.type === 'select'"
      v-tooltip="field.tooltip"
      :value="getFieldValue(field) || []"
      :options="computedOptions"
      :placeholder='field.placeholder'
      :disabled="isFieldDisabled || loadingOptions"
      :single="!field.multiple"
      :hasSearchInput="field.isSearch"
      :selected="field.multiple ? null : getFieldValue(field) ? computedOptions.findIndex(c => c.id === getFieldValue(field).id) : field.preSelection"
      typeReturn="object"
      @input="inputSelect($event)"
    )

    // Input field
    vInput(
      v-else-if="field.type === 'input'"
      :value="value"
      key="vInput"
      :placeholder="field.placeholder"
      :disabled="isFieldDisabled"
      :prependInner="field.prependInner"
      :type="field.inputType || 'text'"
      clearable
      @input="handleInput"
    )

    // Checkbox field with sub-filters
    div.h-40.flex.a-center.ml--15.w-content.fz-14.ws-nowrap.pr-10.text-ellipsis.overflow-hidden.flex-1(
      v-else-if="field.type === 'availability'"
      :style="'cursor: ' + (isFieldDisabled ? '' : 'pointer')"
      @click.stop="toggleSubFilters"
    )
      md-checkbox.tracking-checkbox.flex-shrink-0(
        :checked="value"
        :disabled="isFieldDisabled"
        :style="'min-width: 18px; user-select: none;'"
        touch-target="wrapper"
        @click.stop.prevent="preventCheckboxToggle"
      )
      span.text-ellipsis.overflow-hidden(
        v-tooltip="field.tooltip"
        :class="{ 'opacity-50': isFieldDisabled }"
        @click.stop="toggleSubFilters"
      ) {{ field.label }}

    // Sub-filters for checkbox and availability - displayed below
    .sub-filters(
      v-if="showSubFilters"
    )
      div(v-for="subField in field.subFilters" :key="subField.id")
        // If subField is an array, display fields in a row
        .sub-filters-row.flex.gap-8(
          v-if="Array.isArray(subField)"
        )
          SearchFiltersSidebarAdvancedField(
            v-for="subFieldRow in subField"
            :key="subFieldRow.type"
            :value="getSubFieldValue(subFieldRow)"
            :field="subFieldRow"
            :config="config"
            :entityType="entityType"
            :breadcrumbs="breadcrumbs"
            :isFieldDisabled="subFieldRow.excludeFromOtherAvailability ? checkSubFieldDisabled(subFieldRow) : isFieldDisabled"
            :filterSelected="filterSelected"
            :availability="availability"
            @input="setSubFilter(subFieldRow, $event)"
          )
        // If subField is an object, display as usual
        SearchFiltersSidebarAdvancedField(
          v-else
          :value="getSubFieldValue(subField)"
          :field="subField"
          :config="config"
          :entityType="entityType"
          :breadcrumbs="breadcrumbs"
          :isFieldDisabled="subField.excludeFromOtherAvailability ? checkSubFieldDisabled(subField) : isFieldDisabled"
          :filterSelected="filterSelected"
          :availability="availability"
          @input="setSubFilter(subField, $event)"
        )

    // Date range field
    .flex.j-between.mb-10(
      v-else-if="field.type === 'daterange'"
    )
      .field-label.mb-8.fz-14.fw-600 {{ field.label }}
      .date-range-options.mb-12
        .date-option.flex.a-center.gap-8.mb-4(
          v-for="option in field.options"
          :key="option.label"
          @click="selectDateRange(option.value)"
        )
          md-radio(
            :checked="isDateRangeSelected(option.value)"
            :disabled="isFieldDisabled"
          )
          span.fz-12 {{ option.label }}

      // Custom date range inputs
      .custom-date-range.flex.gap-8
        client-only
          vDatepicker.col(
            :value="getCustomDateFrom()"
            placeholder="From"
            :disabled="isFieldDisabled"
            @input="setCustomDateFrom"
          )
        client-only
          vDatepicker.col(
            :value="getCustomDateTo()"
            placeholder="To"
            :disabled="isFieldDisabled"
            @input="setCustomDateTo"
          )

    DatepickerWithSelect(
      v-else-if="field.type === 'datepickerSelect'"
      :value="filterSelectedAvailability || {}"
      :field="field"
      :isFieldDisabled="isFieldDisabled"
      @input="inputDatepickerWithSelect"
      )

    client-only(
      v-else-if="field.type === 'datepicker'"
    )
      .datepicker-wrapper
        vDatepicker(
          :value="value"
          :placeholder="field.placeholder || field.label"
          :disabled="isFieldDisabled"
          :format="field?.format?.format || 'yyyy-MM-dd'"
          :minimumView="field?.format?.minimumView || 'day'"
          :clear-button="true"
          @input="inputDate($event, field?.format)"
        )

    // Component field
    div(v-else-if="field.type === 'component'")
      component(
        v-if="importComponent(field.component)"
        v-bind="field.props"
        :value="value"
        :is="importComponent(field.component)"
        :disabled="isFieldDisabled"
        @input="inputComponent"
        @click="handleComponentEvent('onClick')"
        @open="handleComponentEvent('onOpen')"
        @render="handleComponentEvent('onRender')"
      )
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
