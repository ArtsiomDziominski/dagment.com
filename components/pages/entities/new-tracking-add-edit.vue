<template lang="pug">
.new-tracking-add-edit-component.flex
  Sidebar
    SearchFiltersSidebarNew(
      page-type="tracking-new"
      v-model="settings"
      :entityType="entityType"
      :apiFilters="resFilters"
      :filterParams="{}"
      @clear="clear"
    )

  .grow.p-30.overflow-x-auto
    Breadcrumbs.mb-30(:list="breadcrumbs")

    slot

    .bg-light-1.round-4
      .flex.gap-5.w-100.p-30.overflow-x-auto
        vButton(
          v-tooltip="submitButton.tooltip"
          theme="blue"
          :icon="submitButton.icon"
          :disabled="submitButton.disabled"
          @click="submit"
        )
          .ws-nowrap {{ submitButton.label }}
        vButton(
          v-tooltip="'Back to tracking'"
          theme="white"
          icon="chevron_left"
          :to="localePath(`/companies/monitoring/new/`)"
        ) Back

      .px-30.pb-30
        .fw-700.mb-16 Monitoring name
        VInput.w-max-full(v-model="name" style="width: 350px" placeholder="Enter monitoring name")
      .px-30.fw-700.mb-16 Conditions
      .w-100.overflow-x-auto
        vTable(
          :items="items"
          :headers="headers"
          :entityType="entityType"
          render-type="new_tracking_add_edit"
          emptyMessage="No conditions added"
          hasAdditionalHeader
          @delete="remove"
        )
</template>

<script>
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import SearchFiltersSidebarNew from '@/components/global/sidebar/menu/search/search-filters-new.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'NewTrackingAddEdit',
  components: {
    Sidebar,
    SearchFiltersSidebarNew,
    Breadcrumbs
  },
  props: {
    initialValues: Object,
    entityType: String,
    breadcrumbs: Array,
    submitButton: Object
  },
  data() {
    return {
      name: '',
      settings: {},
      headers: [
        {
          id: 'condition',
          name: 'Condition'
        },
        {
          id: 'value',
          name: 'Value'
        }
      ]
    }
  },
  computed: {
    // TODO: Hardcode, /members/filters or another one won't work
    resFilters: ({ $store, entityType }) => $store.state.search.resFilters.legal_entity,
    items: ({ settings }) =>
      Object.entries(settings).map(([key, [param, value]]) => {
        let computedValue = value
        if (Array.isArray(value)) computedValue = value.map((a) => a.id || a).join(', ')
        return { condition: param, value: computedValue }
      })
  },
  created() {
    if (this.initialValues) {
      const { name, settings } = this.initialValues
      this.name = name
      this.settings = this.computeSettings(settings)
    }
  },
  methods: {
    computeSettings(value) {
      const result = {}
      for (const param in value) {
        const key = param.split('[')[0]
        result[key] = [param, value[param]]
      }
      return result
    },
    computeValue(settings) {
      const result = {}
      for (const [key, [param, value]] of Object.entries(settings)) {
        result[param] = value
      }
      return result
    },
    clear() {
      this.settings = {}
    },
    remove(item) {
      const [settingName] = item.condition.split('[')
      const settings = { ...this.settings }
      const keys = Object.keys(settings)
      const found = keys.find((a) => a.includes(settingName))
      delete settings[found]
      this.settings = settings
    },
    submit() {
      if (!this.name) return this.$setNotice('error', 'Enter monitoring name')
      const computedValue = this.computeValue(this.settings)
      const settings = Object.fromEntries(
        Object.entries(computedValue).map(([key, value]) => {
          if (Array.isArray(value)) return [key, value.join('|')]
          return [key, value]
        })
      )
      this.$emit('submit', { name: this.name, settings: JSON.stringify(settings) })
    }
  }
}
</script>
