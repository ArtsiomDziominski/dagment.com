<template lang="pug">
  div
    // Breadcrumb navigation
    .breadcrumb-navigation(v-if="breadcrumbs.length > 0")
      .sidebar-menu-item.flex.j-between(
        @click="goBack()"
      ) {{ breadcrumbs.at(-1).title }}
        vIcon(
          name="keyboard_arrow_left"
          size="12"
        )

    // Current level content
    template(v-for="item in currentLevelItems")
      .flex.column(
        v-if="item?.access?.isShow"
        :key="item.id"
        :style="{ 'padding-left': breadcrumbs.length ? '10px' : 0 }"
      )
        .sidebar-menu-item.flex.j-between(
          v-tooltip="getTooltipMenuItem(item)"
          @click="handleItemClick(item)"
        )
          div.flex.a-center
            span {{ item.title }}
            .filter-indicator(
              v-if="hasActiveFiltersAtCurrentLevel(item) || hasActiveFiltersInChildren(item)"
              title="Active filters"
            )
          div(
            v-if="item?.badge?.title"
            :style="{color: item.badge.color, backgroundColor: item.badge.backgroundColor, variant: item.badge.variant}"
            ).ml-auto.mr-5 {{ item.badge.title }}
          vIcon(
            :name="item.children ? 'keyboard_arrow_right' : (openSections[getSectionKey(item)] ? 'keyboard_arrow_down' : 'keyboard_arrow_up')"
            size="12"
          )

        #datepicker.search-filters-fields-component.flex.column.gap-16.w-100(
          v-if="openSections[getSectionKey(item)] && item.filters && item.filters.length > 0"
        )
          div.search-filters-fields-component-wrapper
            div(v-for="field in item.filters" :key="field.id")
              div.search-filters-fields-component-row(v-if="Array.isArray(field)")
                SearchFiltersSidebarAdvancedField(
                  v-for="fieldRow in field"
                  :key="fieldRow.id"
                  :value="getValueAdvancedField({ field: fieldRow, item })"
                  :availability="fieldRow.id"
                  :field="fieldRow"
                  :config="item"
                  :entityType="entityType"
                  :breadcrumbs="breadcrumbs"
                  :filterSelected="filtersSelected?.[field.param || getEntityId(item)]"
                  :isFieldDisabled="checkFieldDisabled(item, fieldRow)"
                  @input="setFilter(item, fieldRow, $event)"
                )
              SearchFiltersSidebarAdvancedField(
                v-else
                :value="getValueAdvancedField({ field, item })"
                :availability="field.id"
                :field="field"
                :config="item"
                :entityType="entityType"
                :breadcrumbs="breadcrumbs"
                :filterSelected="filtersSelected?.[field.param || getEntityId(item)]"
                :isFieldDisabled="checkFieldDisabled(item, field)"
                @input="setFilter(item, field, $event)"
              )
</template>

<script>
import { mapGetters } from 'vuex'
import advancedConfig from '~/config/filters/advanced/advanced.js'
import SearchFiltersSidebarAdvancedField from './search-filters-sidebar-advanced-field.vue'

export default {
  name: 'SearchFiltersSidebarAdvanced',
  components: { SearchFiltersSidebarAdvancedField },
  props: {
    entityType: String
  },
  mounted() {
    this.initializeSections()
  },
  data() {
    return {
      openSections: {},
      currentLevel: 'root',
      breadcrumbs: [],
      navigationStack: []
    }
  },
  computed: {
    ...mapGetters('filters', ['legal_entity', 'member']),
    filtersSelected() {
      return {
        legal_entity: this.legal_entity,
        member: this.member
      }[this.entityType]
    },
    currentLevelItems() {
      if (this.currentLevel === 'root') {
        return advancedConfig.filters || []
      }

      // Find current level items from navigation stack
      let items = advancedConfig.filters
      for (const levelId of this.navigationStack) {
        const found = items.find((item) => item.id === levelId)
        if (found && found.children) {
          items = found.children
        } else {
          return []
        }
      }

      return items || []
    }
  },
  methods: {
    initializeSections() {
      // Auto-open sections that are expanded by default
      this.currentLevelItems.forEach((item) => {
        if (item.expandedByDefault) {
          const sectionKey = this.getSectionKey(item)
          this.$set(this.openSections, sectionKey, true)
        }
      })
    },

    handleItemClick(item) {
      if (item.children && item.children.length > 0) {
        // Navigate to children level
        this.navigateToLevel(item)
      } else {
        // Toggle section
        this.toggleSection(item)
      }
    },

    navigateToLevel(item) {
      console.log('navigateToLevel', item)
      this.breadcrumbs.push({
        id: item.id,
        title: item.title,
        prefixId: item.prefixId
      })
      this.navigationStack.push(item.id)
      this.currentLevel = item.id

      // Auto-open first child if it has expandedByDefault
      this.$nextTick(() => {
        this.currentLevelItems.forEach((child) => {
          if (child.expandedByDefault) {
            const sectionKey = this.getSectionKey(child)
            this.$set(this.openSections, sectionKey, true)
          }
        })
      })
    },

    goBack() {
      if (this.breadcrumbs.length > 0) {
        this.breadcrumbs.pop()
        this.navigationStack.pop()
        this.currentLevel =
          this.navigationStack.length > 0
            ? this.navigationStack[this.navigationStack.length - 1]
            : 'root'
      }
    },

    navigateToBreadcrumb(index) {
      this.breadcrumbs = this.breadcrumbs.slice(0, index + 1)
      this.navigationStack = this.navigationStack.slice(0, index + 1)
      this.currentLevel =
        this.navigationStack.length > 0
          ? this.navigationStack[this.navigationStack.length - 1]
          : 'root'
    },

    toggleSection(item) {
      const sectionKey = this.getSectionKey(item)
      this.$set(this.openSections, sectionKey, !this.openSections[sectionKey])
    },

    getValueAdvancedField({ field, item }) {
      const filterData = this.filtersSelected?.[field.param || this.getEntityId(item)]
      return filterData?.find((f) => f?.[field.type] === field.id)
    },

    setFilter(item, field, payload) {
      const { id, value } = payload

      const entityId = this.getEntityId(item)
      const filterSelectedIndex = this.$store.state.filters?.[this.entityType]?.[
        entityId
      ]?.findIndex((f) => f?.availability === field.id)
      const filterSelected =
        this.$store.state.filters?.[this.entityType]?.[entityId]?.[filterSelectedIndex]

      if (id === 'availability' && filterSelected?.availability === value) {
        this.$store.commit('filters/CLEAR_FILTER_ITEM', {
          id: entityId,
          availability: value,
          entityType: this.entityType
        })
      } else {
        const newValue = filterSelected ? { ...filterSelected } : {}

        if (newValue?.availability) {
          newValue[id] = value
        } else {
          item?.modifiers?.forEach((m) => (newValue[m] = null))
          newValue[id] = value
        }

        this.$store.commit('filters/SET_FILTER', {
          id: entityId,
          value: newValue,
          entityType: this.entityType
        })
      }

      if (
        this.$store.state.filters?.[this.entityType]?.[entityId]?.[filterSelectedIndex] &&
        Object.values(
          this.$store.state.filters?.[this.entityType]?.[entityId]?.[filterSelectedIndex]
        )?.filter(Boolean).length === 1
      ) {
        this.$store.commit('filters/CLEAR_FILTER_ITEM', {
          id: entityId,
          availability:
            this.$store.state.filters?.[this.entityType]?.[entityId]?.[filterSelectedIndex]
              ?.availability,
          entityType: this.entityType
        })
      }

      this.$emit('change')

      // this.$forceUpdate()
    },

    checkFieldDisabled(item, field) {
      const entityId = this.getEntityId(item)
      // Check for conflicts with other fields
      if (
        Array.isArray(field.conflictsWith) &&
        field?.conflictsWith?.length &&
        this.filtersSelected?.[entityId]
      ) {
        const selectedObjectKeys = Object.keys(this.filtersSelected[entityId])
        const conflictValue = field.conflictsWith.find((conflict) =>
          selectedObjectKeys.includes(conflict)
        )
        if (!conflictValue) return false
        const selectedConflictValue = this.filtersSelected[entityId][conflictValue]
        return !!(
          (Array.isArray(selectedConflictValue) && selectedConflictValue.length) ||
          (!Array.isArray(selectedConflictValue) && selectedConflictValue)
        )
      }

      // Special logic for checkbox mutual exclusion
      let currentFilterArray = this.filtersSelected?.[entityId] || []

      // Убеждаемся, что это массив
      if (!Array.isArray(currentFilterArray)) {
        currentFilterArray = []
      }
      const isKnownSelected = currentFilterArray.some((obj) => obj.availability === 'is_known')
      const isUnknownSelected = currentFilterArray.some((obj) => obj.availability === 'is_unknown')

      if (field.id === 'is_known') {
        // "Is known" is disabled if any other checkbox is selected
        return currentFilterArray.some((obj) => obj.availability !== 'is_known')
      } else if (field.id === 'is_unknown') {
        // "Is unknown" is disabled if any other checkbox is selected
        return currentFilterArray.some((obj) => obj.availability !== 'is_unknown')
      } else if (field.id === 'is_any_of' || field.id === 'is_not_any_of') {
        // These checkboxes are disabled if "Is known" or "Is unknown" is selected
        return isKnownSelected || isUnknownSelected
      }

      return false
    },
    getSectionKey(item) {
      return this.navigationStack.length > 0
        ? this.navigationStack.join('_') + '_' + item.id
        : item.id
    },

    getTooltipMenuItem(item) {
      return typeof item.tooltip === 'object'
        ? item.tooltip?.[this.entityType] || item.tooltip?.default || ''
        : item.tooltip
    },

    // Helper method to get the correct entity ID with prefixId support
    getEntityId(item) {
      if (this.currentLevel === 'root') {
        return item.id
      }

      // Find the last prefixId in breadcrumbs, or fallback to breadcrumbs[0].id
      const lastPrefixBreadcrumb = this.breadcrumbs.slice().reverse().find(breadcrumb => breadcrumb.prefixId)
      const prefix = lastPrefixBreadcrumb?.prefixId || this.breadcrumbs?.[0]?.id
      return prefix + item.id
    },

    // Checks if there are active filters in the element or its children
    hasActiveFilters(item) {
      if (!item || !Object.keys(this.filtersSelected).length) return false

      // Check if there are active filters in the current element
      if (item.filters && item.filters.length > 0) {
        const entityId = this.getEntityId(item)
        const currentFilters = this.filtersSelected?.[entityId]
        if (currentFilters && currentFilters.length > 0) {
          return true
        }
      }

      // Recursively check child elements
      if (item.children && item.children.length > 0) {
        return item.children.some((child) => this.hasActiveFilters(child))
      }

      return false
    },

    // Checks active filters considering current navigation level
    hasActiveFiltersAtCurrentLevel(item) {
      if (!item || !Object.keys(this.filtersSelected).length) return false

      // Check if there are active filters in the current element at current level
      if (item.filters && item.filters.length > 0) {
        const entityId = this.getEntityId(item)
        const currentFilters = this.filtersSelected?.[entityId]
        if (currentFilters && currentFilters.length > 0) return true
      }
      if (this.currentLevel === 'root')
        return !!Object.keys(this.filtersSelected)?.find((key) => key.includes(item.id))

      return false
    },

    // Checks if there are active filters in child elements (for navigation)
    hasActiveFiltersInChildren(item) {
      if (!item || !item.children) return false
      return item.children.some((child) => this.hasActiveFilters(child))
    }
  }
}
</script>

<style scoped>
.breadcrumb-navigation {
  display: flex;
  flex-direction: column;
  border-radius: 24px;
  background: var(--color-blue-6);
}

.filter-indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #007bff;
  margin-left: 8px;
  flex-shrink: 0;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
