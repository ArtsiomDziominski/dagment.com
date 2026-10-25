<template lang="pug">
  vSelect(
    v-if="field.type === 'select'"
    v-tooltip="field.tooltip"
    :value="value"
    :options="field.options"
    :placeholder='field.placeholder'
    :disabled="isFieldDisabled"
    @input="$emit('input', { value: $event, id: field.id })"
  )
  vSelect(
    v-else-if="field.type === 'multiselect'"
    v-tooltip="field.tooltip"
    :value="value || []"
    :options="field.options"
    :single="false"
    :placeholder='field.placeholder'
    :disabled="isFieldDisabled"
    @input="$emit('input', { value: $event, id: field.id })"
  )
  vInput(
    v-else-if="field.type === 'input'"
    :value="value"
    :placeholder="field.placeholder"
    :disabled="isFieldDisabled"
    clearable
    @input="input"
  )
  div.h-40.flex.a-center.ml--15.w-content.fz-14.ws-nowrap.pr-10.text-ellipsis.overflow-hidden.flex-1(
    v-else-if="field.type === 'checkbox'"
    :style="'cursor: ' + (isFieldDisabled ? 'not-allowed' : 'pointer')"
  )
    md-checkbox.tracking-checkbox.flex-shrink-0(
      :checked="value"
      :disabled="isFieldDisabled"
      :style="'min-width: 18px'"
      touch-target="wrapper"
      @input="inputCheckbox(!value)"
    )
    span.text-ellipsis.overflow-hidden(
      v-tooltip="field.tooltip"
      :class="{ 'opacity-50': isFieldDisabled }"
    ) {{ field.label }}
  div(v-else-if="field.type === 'field-checkbox-picker'")
    component(
      v-if="importComponent('/common/filters/field-checkbox-picker.vue')"
      :is="importComponent('/common/filters/field-checkbox-picker.vue')"
      :value="value"
      :field="field"
      :config="config"
      :disabled="isFieldDisabled"
      @input="inputCheckboxPicker"
    )
  div(v-else-if="field.type === 'component'")
    component(
      v-if="importComponent(field.component)"
      v-bind="field.props"
      :value="value"
      :is="importComponent(field.component)"
      :disabled="isFieldDisabled"
      @input="inputCheckboxPicker"
    )
  .flex.j-between.mb-10(v-else-if="field.type === 'datepicker'")
    client-only
      vDatepicker.col(
        :value="value"
        :placeholder="field.placeholder"
        :disabled="isFieldDisabled"
        @input="inputDate"
      )
</template>

<script>
import PortalWrapper from '~/components/common/portal-wrapper.vue'

export default {
  name: 'SearchFiltersSidebarBasicField',
  components: { PortalWrapper },
  props: {
    value: [String, Number, Boolean, Array],
    field: {
      type: Object,
      required: true
    },
    isFieldDisabled: {
      type: Boolean,
      required: false,
      default: true
    },
    config: {
      type: Object,
      required: false,
      default: () => ({})
    }
  },
  // Add computed property to prevent unnecessary re-renders
  computed: {
    fieldKey() {
      return `${this.field.id}-${this.field.type}`
    }
  },
  data() {
    return {
      componentCache: {},
      sort: []
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.setupDatepickerPositioning()
    })
  },
  beforeDestroy() {
    this.removeDatepickerPositioning()

    if (this.observer) this.observer.disconnect()
  },
  methods: {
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
    inputCheckboxPicker(value) {
      // Prevent unnecessary emissions if value hasn't changed
      if (this.value !== value) {
        this.$emit('input', { value, id: this.field.id })
      }
    },
    inputCheckbox(value) {
      // Prevent unnecessary emissions if value hasn't changed
      if (this.value !== value) {
        this.$emit('input', { value, id: this.field.id })
      }
    },
    inputDate(value) {
      this.$emit('input', { value: new Date(value).toISOString().split("T")[0], id: this.field.id })
    },
    input(value) {
      // Prevent unnecessary emissions if value hasn't changed
      if (this.value !== value) {
        this.$emit('input', { value: value, id: this.field.id })
      }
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
    }
  }
}
</script>

<style scoped></style>
