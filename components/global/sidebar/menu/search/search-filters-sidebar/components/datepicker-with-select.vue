<template lang="pug">
  div.datepicker-select-wrapper
    vSelect(
      v-tooltip="field.tooltip"
      :value="value && value[field.id]"
      :options="options"
      :placeholder='field.placeholder'
      :disabled="isFieldDisabled"
      :single="!field.multiple"
      :hasSearchInput="field.isSearch"
      :hasSelectedOption="false"
      :selected="options.findIndex(o => o.id === selectedOptionId) || 0"
      typeReturn="object"
      @input="inputSelect"
    )
    client-only
      .datepicker-wrapper
        vDatepicker(
          v-for="datepicker in field.datepicker"
          :key="datepicker.id"
          :value="value && value[datepicker.id]"
          :placeholder="datepicker.placeholder || datepicker.label"
          :disabled="isFieldDisabled"
          :format="datepicker?.format?.[selectedOptionId]?.format"
          :minimumView="datepicker?.format?.[selectedOptionId]?.minimumView"
          :clear-button="true"
          @input="inputDate($event, datepicker.id, datepicker?.format?.[selectedOptionId])"
        )
</template>

<script>
import { formatDateByPattern } from '~/helpers/date'

export default {
  name: 'DatepickerWithSelect',
  props: {
    value: {
      type: Object,
      required: true
    },
    from: {
      type: String,
      required: false,
      default: null
    },
    to: {
      type: String,
      required: false,
      default: null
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
    }
  },
  data() {
    return {
      options: [
        {
          id: 'dates_full',
          name: 'Exact date'
        },
        {
          id: 'dates_years',
          name: 'Year'
        }
      ]
    }
  },
  computed: {
    selectedOptionId() {
      return (this.value && this.value[this.field.id]?.id) || this.options[0]
    }
  },
  methods: {
    inputSelect(value) {
      this.$emit('input', { value, id: this.field.id })

      const selectedOptionsId = value?.id
      if (this.value && this.value[':from']) {
        const formatFrom = this.field.datepicker.find(d => d.id === ':from')
        this.inputDate(new Date(this.value[':from'])?.toString(), ':from', formatFrom?.format?.[selectedOptionsId])
      }
      if (this.value && this.value[':to']) {
        const formatTo = this.field.datepicker.find(d => d.id === ':to')
        this.inputDate(new Date(this.value[':to'])?.toString(), ':to', formatTo?.format?.[selectedOptionsId])
      }
    },
    inputDate(value, id, format) {
      // if (!this.value || !this.value[this.field.id]) {
      //   this.$emit('input', { value: this.options[0], id: this.field.id })
      // }
      const args = {
        value: value ? formatDateByPattern(value, format?.format || 'yyyy-MM-dd') : null,
        id
      }
      this.$emit('input', args)
    }
  }
}
</script>

<style scoped>
.datepicker-select-wrapper {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Datepicker clear button styles */
.datepicker-wrapper {
  display: flex;
  position: relative;
  gap: 16px;
  flex-direction: row;
}

.datepicker-wrapper :deep(.vdp-datepicker__clear-button) {
  opacity: 0;
  transition: opacity 0.2s ease;
}

.datepicker-wrapper:hover :deep(.vdp-datepicker__clear-button) {
  opacity: 1;
}
</style>
