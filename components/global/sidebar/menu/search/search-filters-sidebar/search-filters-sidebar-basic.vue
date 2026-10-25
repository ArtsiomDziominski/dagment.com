<template lang="pug">
  div
    .flex.column(
      v-for="item in filtersSchema"
      :key="item.id"
    )
      .sidebar-menu-item.flex.j-between(
        v-tooltip="item.tooltip"
        @click="toggleSection(item)"
      )
        div.flex.a-center {{ item.title }}
        vIcon(:name="openSections[item.id] ? 'keyboard_arrow_down' : 'keyboard_arrow_up'" size="12")

      #datepicker.search-filters-fields-component.flex.column.gap-16.w-100(v-if="openSections[item.id]")
        div.search-filters-fields-component-wrapper
          div(v-for="(field, index) in item.fields" :key="`${item.id}-${index}-${field.id}`")
            div.search-filters-fields-component-row(v-if="Array.isArray(field)")
              SearchFiltersSidebarBasicField(
                v-for="(fieldRow, rowIndex) in field"
                :key="`${item.id}-${index}-row-${rowIndex}-${fieldRow.id}`"
                :value="getValueBasicField({ field: fieldRow, item })"
                :field="fieldRow"
                :config="item"
                :isFieldDisabled="checkFieldDisabled(item, fieldRow)"
                @input="setFilter(item, fieldRow, $event)")
            SearchFiltersSidebarBasicField(
              v-else
              :key="`${item.id}-${index}-${field.id}`"
              :value="getValueBasicField({ field, item })"
              :field="field"
              :config="item"
              :isFieldDisabled="checkFieldDisabled(item, field)"
              @input="setFilter(item, field, $event)")
</template>

<script>
import { mapGetters } from 'vuex'
import configFilters from '~/config/filters/basic/main'
import SearchFiltersSidebarBasicField from '~/components/global/sidebar/menu/search/search-filters-sidebar/search-filters-sidebar-basic-field.vue'

export default {
  name: 'SearchFiltersSidebarBasic',
  components: { SearchFiltersSidebarBasicField },
  props: {
    entityType: String
  },
  mounted() {
    this.filtersSchema.forEach((item) => {
      if (item?.isOpenSelect) this.toggleSection(item)
    })
  },
  data() {
    return {
      openSections: {}
    }
  },
  computed: {
    ...mapGetters('filters', ['legal_entity', 'member']),
    filtersSelected({ legal_entity, member, entityType }) {
      return {
        legal_entity,
        member
      }[entityType]
    },
    filtersSchema() {
      return configFilters?.[this.entityType]?.filters || []
    }
  },
  methods: {
    toggleSection(item) {
      this.$set(this.openSections, item.id, !this.openSections[item.id])
    },
    getValueBasicField({ field, item }) {
      return this.filtersSelected?.[field.param || item.id]?.[0]?.[field.id]
    },
    setFilter(item, field, payload) {
      const { id, value } = payload
      const availabilityDefault = 'is_any_of'

      const entityId = field.param || item.id
      const filterSelectedIndex = this.$store.state.filters?.[this.entityType]?.[
        entityId
      ]?.findIndex((f) => f?.availability === availabilityDefault)
      const filterSelected =
        this.$store.state.filters?.[this.entityType]?.[entityId]?.[filterSelectedIndex]

      // Check if value actually changed to prevent unnecessary updates
      const currentValue = filterSelected?.[id]
      if (currentValue === value) {
        return
      }

      if (filterSelected) {
        // Use Vue.set to maintain reactivity without forcing re-render
        this.$set(filterSelected, id, value)
        if ((!value || !value?.length) && id === 'value') {
          this.$store.commit('filters/CLEAR_FILTER_ITEM', {
            id: entityId,
            availability: availabilityDefault,
            entityType: this.entityType
          })
        }
      } else {
        const newValue = filterSelected ? { ...filterSelected } : {}
        item?.modifiers?.forEach((m) => (newValue[m] = null))
        const fixedModifiers = item?.fixedModifiers || {}
        this.$store.commit('filters/SET_FILTER', {
          id: entityId,
          value: { ...newValue, ...fixedModifiers, [id]: value },
          entityType: this.entityType
        })
      }

      this.$emit('change')
    },
    checkFieldDisabled(item, field) {
      if (
        Array.isArray(field?.conflictsWith) &&
        field.conflictsWith.length &&
        this.filtersSelected?.[item.id]
      ) {
        return field.conflictsWith.some(
          (conflict) => this.filtersSelected?.[item.id]?.[0]?.[conflict]
        )
      }
      return false
    }
  }
}
</script>

<style scoped></style>
