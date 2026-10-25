<template lang="pug">
.table-config-sidebar.sidebar-col
  .sidebar-title
    .sidebar-title-filters {{ config.title }}
    div.relative.l-15
      md-icon-button(id="filters-menu" @click="toggleFilterMenu")
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
            path(d="M479.79-192Q450-192 429-213.21t-21-51Q408-294 429.21-315t51-21Q510-336 531-314.79t21 51Q552-234 530.79-213t-51 21Zm0-216Q450-408 429-429.21t-21-51Q408-510 429.21-531t51-21Q510-552 531-530.79t21 51Q552-450 530.79-429t-51 21Zm0-216Q450-624 429-645.21t-21-51Q408-726 429.21-747t51-21Q510-768 531-746.79t21 51Q552-666 530.79-645t-51 21Z")
      client-only
        vDropdownMenu(
          :menu="config.filtersMenu"
          @action="filtersAction"
          :anchor='"filters-menu"'
          :open="isFilterMenuOpen"
          @close="handleMenuClose"
        )
    //- .flex.gap-20
    //-   vIconBtn(
    //-     v-for="(item, index) in config.menuButtons"
    //-     v-tooltip="item.tooltip"
    //-     :key="index"
    //-     :icon="item.icon"
    //-     @click="$emit(item.emit)"
    //-   )

  template(v-if="levels.length")
    .sidebar-menu-item.flex.j-between.active(@click="removeLevel(levels.length - 1)")
      div {{ lastLevel }}
      md-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
          path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")

    template(v-for="(value, name) in currentLevel")
      .sidebar-menu-item.flex.j-between.sub(v-if="typeof value === 'string'" @click.capture="select(name, value)")
        div.flex.a-center
          vCheckbox(:value="headersIds.includes(value)")
          div.ml-12 {{ name }}
        //- md-icon
        //-   svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
        //-     path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
      .sidebar-menu-item.flex.j-between.sub(v-else @click="setLevel(name)")
        div.flex.a-center
          vCheckbox.mr-10(
            :value="currentLevelCounts[name][1] > 0"
            :icon="currentLevelCounts[name][0] === currentLevelCounts[name][1] ? 'check' : 'remove'"
            @click="setValues(name)")
          div.ml-12 {{ name }}
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
            path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
        //- vIcon.ml-auto.color-green-1(
        //-   v-if="currentLevelCounts[name][1] > 0"
        //-   name="check"
        //-   size="16")

  draggable.d-contents(v-else :list="menu" @update="dragEnd")
    .sidebar-menu-item.flex.j-between.relative(v-for="item in menu" @click="setMenuItem(item)")
      div.flex.a-center
        vCheckbox.mr-10(
          :value="menuSelectedCount[item.name] > 0"
          :icon="menuCount[item.name] > menuSelectedCount[item.name] ? 'remove' : 'check'"
          @click="selectAll(item)")
        div.ml-12.flex.a-center {{ item.name }}
          .dot-status(v-if="menuSelectedCount[item.name] > 0" class="translate-x-5px")
            .dot.bg-color-blue-7
      md-icon.open-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
          path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
      .flex.gap-15.ml-auto
        md-icon.drag-icon.c-move(v-tooltip="'Drag to change order'")
          svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor")
            path(d="M324-432v-294L219-621l-51-51 192-192 192 192-51 51-105-105v294h-72ZM600-96 408-288l51-51 105 105v-294h72v294l105-105 51 51L600-96Z")
</template>

<script>
import draggable from 'vuedraggable'
import getBulkDataExportConfig from '@/helpers/render/bulk-data-export/get-bulk-data-export-config'
import getTableSettingsConfig from '@/helpers/render/table-settings/get-table-settings-config'

export default {
  name: 'TableConfig',
  components: {
    draggable
  },
  props: {
    type: String,
    filters: Object,
    selected: Array,
    headersIds: Array
  },
  data() {
    return {
      config: {},
      levels: [],
      menuCount: {},
      menu: [
        {
          name: 'Basic data',
          filterKey: 'le_legal_entities',
          prefix: 'LE'
        },
        {
          name: 'Capital',
          filterKey: 'le_shares',
          key: 'legal_entities.shares',
          prefix: 'SH'
        },
        {
          name: 'Contacts',
          filterKey: 'le_contacts',
          key: 'legal_entities.contacts',
          prefix: 'CT'
        },
        {
          name: 'Identifiers',
          filterKey: 'identifiers',
          key: 'identifiers',
          prefix: 'ID'
        },
        {
          name: 'Members',
          filterKey: 'le_members',
          key: 'legal_entities.members',
          prefix: 'MB'
        }
      ],
      menuItem: null,
      filtersMenu: [
        [
          {
            label: 'Clear filters',
            icon: 'cancel',
            action: 'clearFilters'
          }
        ],
        [
          {
            label: 'Load filters',
            icon: 'upload',
            action: 'loadFilters'
          },
          {
            label: 'Save filters',
            icon: 'star',
            children: [
              [
                {
                  label: 'Save as new filter set',
                  action: 'saveFilters'
                }
              ]
            ]
          },
          {
            label: 'Delete filters',
            icon: 'delete',
            action: 'deleteFilters'
          }
        ]
      ],
      isFilterMenuOpen: false
    }
  },
  computed: {
    menuSelectedCount() {
      const allSelectedCount = this.headersIds.length
      const result = {}

      for (const item of this.menu) {
        if (item.key) result[item.name] = this.headersIds.filter((a) => a.includes(item.key)).length
      }
      result['Basic data'] =
        allSelectedCount - Object.values(result).reduce((acc, cur) => acc + cur, 0)

      return result
    },
    lastLevel: ({ levels }) => levels[levels.length - 1],
    currentLevel: ({ menuItem, levels }) => {
      if (levels.length === 1) return menuItem

      let result = menuItem
      for (const name of levels) {
        if (result[name]) result = result[name]
        else continue
      }
      return result
    },
    currentLevelCounts() {
      if (!this.currentLevel) return {}

      const [firstKey] = Object.keys(this.currentLevel)
      const itemsType = typeof this.currentLevel[firstKey]

      if (itemsType === 'object') {
        return this.getCurrentLevelCounts(this.currentLevel, this.headersIds)
      }
      return {}
    }
  },
  created() {
    this.setConfig()
    this.setMenuCount()
    this.changeMenuOrder()
  },
  methods: {
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
    },
    filtersAction(action) {
      const actions = {
        clearFilters: () => {},
        loadFilters: () => this.$emit('load'),
        saveFilters: () => this.$emit('save'),
        deleteFilters: () => {}
      }
      actions[action]()
    },
    setConfig() {
      const titles = {
        'bulk-data-export': 'Export settings',
        'table-settings': 'Data selection'
      }
      const tooltips = {
        'bulk-data-export': {
          save: 'Save export settings',
          load: 'Load export settings',
          clear: 'Clear export settings'
        },
        'table-settings': {
          save: 'Save table settings',
          load: 'Load table settings',
          clear: 'Clear table settings'
        }
      }
      const additionalMenu = {
        'bulk-data-export': [
          [
            {
              label: 'Clear export settings',
              icon: 'cancel',
              action: 'clearFilters'
            }
          ],
          [
            {
              label: 'Load export settings',
              icon: 'upload',
              action: 'loadFilters'
            },
            {
              label: 'Save export settings',
              icon: 'star',
              children: [
                [
                  {
                    label: 'Save as new export settings set',
                    action: 'saveFilters'
                  }
                ]
              ]
            },
            {
              label: 'Delete export settings',
              icon: 'delete',
              action: 'deleteFilters'
            }
          ]
        ],
        'table-settings': [
          [
            {
              label: 'Clear table settings',
              icon: 'cancel',
              action: 'clearFilters'
            }
          ],
          [
            {
              label: 'Load table settings',
              icon: 'upload',
              action: 'loadFilters'
            },
            {
              label: 'Save table settings',
              icon: 'star',
              children: [
                [
                  {
                    label: 'Save as new table settings set',
                    action: 'saveFilters'
                  }
                ]
              ]
            },
            {
              label: 'Delete table settings',
              icon: 'delete',
              action: 'deleteFilters'
            }
          ]
        ]
      }
      const { save, load, clear } = tooltips[this.type]
      this.config.title = titles[this.type]
      this.config.filtersMenu = additionalMenu[this.type]
      this.config.menuButtons = [
        {
          tooltip: save,
          icon: 'saved_search',
          emit: 'save'
        },
        {
          tooltip: load,
          icon: 'youtube_searched_for',
          emit: 'load'
        },
        {
          tooltip: clear,
          icon: 'search_off',
          emit: 'clear'
        }
      ]
    },
    setMenuCount() {
      for (const { name, filterKey } of this.menu) {
        const items = this.getItems(name, filterKey)
        const count = this.getAllConfigValues(items).length
        this.menuCount[name] = count
      }
    },
    dragEnd() {
      this.changeMenuOrder()
      this.$emit('dragend')
    },
    changeMenuOrder() {
      this.$emit(
        'changeMenuOrder',
        this.menu.map((a) => a.key || 'basic_data')
      )
    },
    setMenuItem({ name, filterKey }) {
      if (name === this.levels[0]) {
        this.removeLevel(0)
        this.menuItem = null
      } else {
        this.menuItem = this.getItems(name, filterKey)
        this.levels = [name]
      }
    },
    getItems(name, filterKey) {
      const filters = this.filters[filterKey] || {}
      if (this.type === 'bulk-data-export')
        return getBulkDataExportConfig('legal_entity', name, filters)
      else if (this.type === 'table-settings') return getTableSettingsConfig(name)
    },
    setLevel(key) {
      this.levels.push(key)
    },
    removeLevel(index) {
      this.levels = this.levels.slice(0, index)
      // this.levels = index === 0 ? [] : this.levels.slice(0, index)
    },
    select(name, value) {
      const output = this.computeItem(name, value)
      this.$emit('select', output)
    },
    selectAll({ name, key, filterKey }) {
      const isAllValuesSelected = this.menuCount[name] === this.menuSelectedCount[name]
      let uniqItems

      if (isAllValuesSelected) {
        const menuKeys = this.menu.map((a) => a.key).filter((a) => a)
        if (name === 'Basic data')
          uniqItems = this.selected.filter((a) => menuKeys.some((key) => a.id.includes(key)))
        else uniqItems = this.selected.filter((a) => !a.id.includes(key))
      } else {
        const items = this.getItems(name, filterKey)
        const values = this.getAllConfigValues(items)
        return this.emitValues(values)
      }

      this.$emit('selectAll', uniqItems)
    },
    setValues(key) {
      const [count, selectedCount] = this.currentLevelCounts[key]
      const isAllValuesSelected = count === selectedCount
      const values = this.getAllConfigValues(this.currentLevel[key])

      if (isAllValuesSelected) {
        const valuesIds = values.map((a) => a.id)
        const selected = this.selected.filter((a) => !valuesIds.includes(a.id))
        this.$emit('selectAll', selected)
      } else this.emitValues(values)
    },
    emitValues(items) {
      const values = items.map((a) => this.computeItem(a.name, a.id))
      const uniqItems = [
        ...new Map([...this.selected, ...values].map((item) => [item.id, item])).values()
      ]
      this.$emit('selectAll', uniqItems)
    },
    getAllConfigValues(object) {
      const result = []
      const recurse = (object) => {
        for (const key in object) {
          const value = object[key]
          if (typeof value === 'object') recurse(value)
          else result.push({ name: key, id: value })
        }
      }
      recurse(object)
      return result
    },
    computeItem(key, value) {
      const output = { id: value }
      const name = this.computeName(key, value)
      if (this.type === 'bulk-data-export') output.name = this.setPrefix(name, value)
      else if (this.type === 'table-settings') output.name = name
      return output
    },
    computeName(name, id) {
      // TODO
      // const exceptions = [
      //   'Addresses',
      //   'Dates',
      //   'Capital',
      //   'Share par value',
      //   'Shares',
      //   'Industries'
      // ]
      const exceptions = {
        'legal_entities.addresses': 'Addresses',
        'legal_entities.members.addresses': 'Addresses',
        'legal_entities.dates': 'Dates',
        'legal_entities.industries': 'Industries'
      }
      const keys = Object.keys(exceptions)
      const found = exceptions[keys.find((key) => id.includes(key))]
      let output = name

      if (found === 'Addresses') {
        const types = {
          'legal_entities.addresses.type=headquarter': 'Headquarter address',
          'legal_entities.addresses.type=parent_company': 'Parent company jurisdiction',
          'legal_entities.addresses.type=physical': 'Physical address',
          'legal_entities.addresses.type=postal': 'Postal address',
          'legal_entities.addresses.type=principal_activity': 'Principal activity address',
          'legal_entities.addresses.type=registered': 'Registered address',
          'legal_entities.members.addresses.type=individual_residence':
            'Individual residence address',
          'legal_entities.members.addresses.type=postal': 'Postal address'
        }
        const addressType = types[Object.keys(types).find((key) => id.includes(key))]
        output = `${addressType} - ${output}`
      } else if (found === 'Dates') output += ' date'
      else if (found === 'Capital') output += ' capital'
      else if (found === 'Share par value') output += ' share par value'
      else if (found === 'Shares') output += ' shares'
      else if (found === 'Industries') output += ' industry'

      return output
    },
    setPrefix(name, id) {
      const BASIC_DATA_PREFIX = this.menu.find((a) => a.name === 'Basic data').prefix
      const prefix = this.menu.find((a) => a.key && id.includes(a.key))?.prefix || BASIC_DATA_PREFIX
      return `${prefix}: ${name}`
    },
    getCurrentLevelCounts(currentLevel, headersIds) {
      const result = {}

      for (const key in currentLevel) {
        result[key] = this.getCount(currentLevel[key], headersIds)
      }

      return result
    },
    getCount(currentLevel, headersIds) {
      let count = 0
      let selectedCount = 0

      const recurse = (object) => {
        const [firstKey] = Object.keys(object)
        const objectType = typeof object[firstKey]

        if (objectType === 'string') selectedCount += this.getSelectedCount(object, headersIds)
        for (const key in object) {
          const value = object[key]
          if (objectType === 'object') recurse(value)
          else count += 1
        }
      }

      recurse(currentLevel)
      return [count, selectedCount]
    },
    getSelectedCount(object, headersIds) {
      const values = Object.values(object)
      let selectedCount = 0

      for (const value of values) {
        if (headersIds.includes(value)) selectedCount += 1
      }

      return selectedCount
    }
  }
}
</script>
