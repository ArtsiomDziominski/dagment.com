<template lang="pug">
.search-filters-fields-component.flex.column.gap-16.w-100
  .filter.flex.column.gap-16(v-for="availability in availabilities" :key="`filter-${availability}`")
    .flex.a-center
      vCheckbox(
        :value="computeAvailability(availability) === active"
        @click="(models['availability='] = computeAvailability(availability)), emit()"
      )
      .flex.a-center.ml-12.fz-14
        div {{ availability }}
    template(v-if="['is_any_of', 'is_not_any_of'].includes(active)")
      .field(
        v-show="computeAvailability(availability) === active"
        v-for="({ type, paramPart, items, isSingle, isStable, placeholder, placeholderPart }, fieldIndex) in fields"
        :key="`field-${fieldIndex}`"
      )
        vSelect(
          v-if="type === 'select'"
          v-model="models[paramPart]"
          :options="items"
          :single="isSingle"
          :stable="isStable"
          :placeholder="setPlaceholder(placeholder, placeholderPart)"
          :selectWholeOption="pageType !== 'tracking-new'"
          @change="emit"
        )
        vInput(
          v-else-if="type === 'input'"
          v-model="models[paramPart]"
          :placeholder="setPlaceholder(placeholder, placeholderPart)"
          @input="emit"
          type="text"
          clearable
        )
        .flex.j-between(v-else-if="type === 'number'")
          vInput.col(
            v-for="(item, index) in ['from=', 'to=']"
            :key="index"
            v-model="models[item]"
            type="number"
            :placeholder="['From', 'To'][index]"
            @input="debounceChange"
          )
        .flex.j-between(v-else-if="type === 'date'")
          client-only
            vDatepicker.col(
              v-for="(item, index) in ['from=', 'to=']"
              :key="index"
              v-model="models[item]"
              :class="{ 'sticky-to-right': index === 1 }"
              :placeholder="['From', 'To'][index]"
              :format="dateFormat.format"
              :minimumView="dateFormat.minimumView"
              :clear-button="true"
              @closed="debounceChange"
              @cleared="debounceChange"
            )
</template>

<script>
export default {
  name: 'FiltersFields',
  props: {
    pageType: String,
    fields: Array,
    param: String,
    params: Object
  },
  data() {
    return {
      models: {},
      availabilities: ['Is any of', 'Is not any of', 'Is known', 'Is unknown']
    }
  },
  computed: {
    debounceChange: ({ $util, emit }) => $util.debounce(emit, 1000),
    active: ({ models }) => models['availability='],
    dateFormat() {
      const formats = {
        dates_full: {
          format: 'yyyy-MM-dd',
          minimumView: 'day'
        },
        dates_years: {
          format: 'yyyy',
          minimumView: 'year'
        }
      }
      const format = this.models['date_format='] || 'dates_full'
      return formats[format]
    }
  },
  created() {
    this.models = this.setModels()
  },
  methods: {
    setModels() {
      const models = Object.fromEntries(this.fields.map(({ paramPart }) => [paramPart, '']))
      const [paramKey] = this.param.split('[')
      const firstParam = this.params[paramKey]

      if (firstParam) return this.setExistingProfile(firstParam)
      else {
        const parts = this.$util.getFilterParamParts(this.param)
        for (const [part, partValue] of parts) {
          let value = partValue
          if (!value) {
            if (part === 'accuracy') value = 'start_with'
            else if (part === 'availability') value = 'is_any_of'
            else if (part === 'date_format') value = 'dates_full'
          }
          models[`${part}=`] = value
        }

        return models
      }
    },
    setExistingProfile([param, value]) {
      const parts = this.$util.getFilterParamParts(param)
      const models = { value }

      for (const [part, partValue] of parts) {
        if (part === 'availability' && ['is_known', 'is_unknown'].includes(partValue)) {
          models.value = ''
        }

        let current = partValue
        const found = this.fields.find((a) => a.paramPart === `${part}=`)

        if (found && found.type === 'select' && !found.isSingle) {
          const ids = partValue.split(',')
          current = found.items.filter((a) => ids.includes(a.id))
        }

        models[`${part}=`] = current
      }

      if (param.includes('date_format')) models.value = ''

      return models
    },
    emit($event) {
      const models = Object.entries(this.models).filter(([part, value]) => part !== 'value')
      const param = this.computeParam(this.param, models)
      let value = this.models.value

      if (param.includes('[from=') && param.includes('[to=')) value = true

      if (['is_known', 'is_unknown'].includes(this.active)) {
        if (param.includes('[from=') && param.includes('[to=')) this.$emit('change', [param, value])
        else {
          const param = this.param.replace('availability=', `availability=${this.active}`)
          return this.$emit('change', [param, true])
        }
      }

      this.$emit('change', [param, value])
    },
    computeParam(param, fields) {
      // const currentValue = param.match(`/(?<=${paramPart})(.*?)(?=\])/gi`)
      // /(?<=\[)(.*?)(?=\])/g get all between []
      let output = param
      for (const [part, partValue] of fields) {
        const value = Array.isArray(partValue) ? partValue.map((a) => a.id).join(',') : partValue
        output = output.replace(part, `${part}${value}`)
      }

      return output
    },
    computeAvailability(value) {
      return value.toLowerCase().replace(/\s/g, '_')
    },
    setPlaceholder(placeholder, placeholderPart) {
      if (placeholder) return placeholder
      else if (placeholderPart) {
        const parts = {
          is_any_of: ' to include',
          is_not_any_of: ' to exclude'
        }
        return placeholderPart + parts[this.active]
      }
    }
  }
}
</script>
