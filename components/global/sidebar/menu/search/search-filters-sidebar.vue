<template lang="pug">
.d-contents
  .sidebar-col
    .sidebar-title
      div.sidebar-title-filters Filters
      div.relative.l-15
        md-icon-button(id="filters-menu" @click="toggleFilterMenu")
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
              path(d="M479.79-192Q450-192 429-213.21t-21-51Q408-294 429.21-315t51-21Q510-336 531-314.79t21 51Q552-234 530.79-213t-51 21Zm0-216Q450-408 429-429.21t-21-51Q408-510 429.21-531t51-21Q510-552 531-530.79t21 51Q552-450 530.79-429t-51 21Zm0-216Q450-624 429-645.21t-21-51Q408-726 429.21-747t51-21Q510-768 531-746.79t21 51Q552-666 530.79-645t-51 21Z")
        client-only
          vDropdownMenu(
            :menu="filtersMenu"
            @action="filtersAction"
            :anchor='"filters-menu"'
            :open="isFilterMenuOpen"
            @close="handleMenuClose"
          )

    .sidebar-title
      div.sidebar-title-advanced Advanced
      vSwitch(v-model="isAdvanced" @change="changeAdvanced")

    //template(v-if="crumbs.length")
    //  .sidebar-menu-item.flex.j-between.active(@click="removeCrumbs(crumbs.length - 1)")
    //    div {{ lastCrumb }}
    //    md-icon(v-if="crumbs.length")
    //      svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
    //        path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")
    //  FiltersFields(
    //    v-if="currentLevel === 'fields' && fields"
    //    :fields="fields"
    //    :param="param"
    //    :params="params"
    //    @change="setParam")
    //  template(v-else )
    //    .sidebar-menu-item.flex.j-between.sub(
    //      v-for="(value, name) in currentLevel"
    //      @click="setSubLevel(name, value)")
    //      div {{ name }}
    //      md-icon(v-if="crumbs.length")
    //        svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
    //          path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")

    //template(v-else)
    SearchFiltersSidebarBasic(v-if="!isAdvanced" :entityType="entityType" @change="$emit('change')")
    SearchFiltersSidebarAdvanced(v-else :entityType="entityType" @change="$emit('change')")
</template>

<script>
import FiltersFields from './filters-fields'
import SearchFiltersSidebarBasic from '~/components/global/sidebar/menu/search/search-filters-sidebar/search-filters-sidebar-basic.vue'

import getLevelConfig from './get-level-config/get-level-config'
import getLevels from './get-levels'
import getFields from './get-fields/get-fields'
import util from '@/helpers/logic/util/util'

import getMenu from './menu/get-menu.js'
import getConfig from './menu/get-config'
import SearchFiltersSidebarAdvanced from '~/components/global/sidebar/menu/search/search-filters-sidebar/search-filters-sidebar-advanced.vue'

export default {
  name: 'SearchFiltersSidebar',
  components: {
    SearchFiltersSidebarAdvanced,
    SearchFiltersSidebarBasic,
    FiltersFields
  },
  props: {
    initialValue: Object,
    entityType: String,
    apiFilters: Object,
    filterParams: Object
  },
  data: () => ({
    isAdvanced: false,
    menu: null,
    menuConfig: null,
    crumbs: [],
    levels: null,
    levelConfigKey: '',
    levelsConfig: null,
    fields: null,
    params: {},
    param: null,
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
  }),
  computed: {
    loadedFilters: ({ $store }) => $store.state.loadedFilters,
    lastCrumb: ({ crumbs }) => crumbs[crumbs.length - 1],
    paramsCodes: ({ params, $util }) => {
      return $util.unique(Object.keys(params).map((a) => a.substring(0, 5)))
    },
    currentLevel: ({ crumbs, levels }) => {
      if (crumbs.length === 1) return levels
      const [, ...restCrumbs] = crumbs
      let current = levels

      for (const name of restCrumbs) {
        if (current[name]) current = current[name]
      }

      return current
    }
  },
  watch: {
    params: {
      deep: true,
      handler() {
        this.emitChange()
      }
    },
    loadedFilters(filters) {
      if (filters) {
        for (const filter of filters) {
          this.setParam(filter)
        }
        this.$store.commit('setLoadedFilters', null)
      }
    }
  },
  created() {
    const { menu } = getMenu[this.entityType]
    this.menu = menu
    const { main, sub = {} } = getConfig[this.entityType]
    this.menuConfig = { main, sub }

    if (this.initialValue) {
      for (const [key, value] of Object.entries(this.initialValue)) {
        this.setParam([key, value])
      }
    }
  },
  methods: {
    addCrumb(name) {
      this.crumbs.push(name)
    },
    removeCrumbs(index) {
      this.crumbs = this.crumbs.slice(0, index)
    },
    getMenuLevelsCopy() {
      const { levels } = getMenu[this.entityType]
      return JSON.parse(JSON.stringify(levels))
    },
    getMenuMainConfig(key) {
      return this.menuConfig.main[key]
    },
    setMainLevel(name) {
      this.levels = null
      const menuLevelsCopy = this.getMenuLevelsCopy()
      if (name === this.crumbs[0]) {
        this.removeCrumbs(0)
      } else {
        this.crumbs = [name]

        if (menuLevelsCopy[name] === 'menu-item') {
          const [, code] = this.getMenuMainConfig(name)
          const levelsConfig = getLevelConfig(this.entityType, { configKey: name, code })
          this.levelsConfig = levelsConfig
          this.levels = { ...getLevels(levelsConfig) }
          this.levelConfigKey = name
        } else {
          this.levels = { ...menuLevelsCopy[name] }
        }
      }
    },
    setSubLevel(name, value) {
      this.addCrumb(name)
      const sub = this.menuConfig.sub

      if (value === 'fields') {
        const key = this.crumbs.join('.').replace(this.levelConfigKey + '.', '')
        let apiFiltersKey

        if (this.levelConfigKey.includes('.')) [, apiFiltersKey] = sub[this.levelConfigKey]
        else [, , apiFiltersKey] = this.getMenuMainConfig(this.levelConfigKey)

        const configValue = this.levelsConfig[key]
        const filtersFromApi = this.apiFilters[apiFiltersKey]
        const { fields, param } = getFields(key, configValue, filtersFromApi)
        this.fields = fields
        this.param = param
      } else if (value === 'menu-item') {
        const menuLevelsCopy = this.getMenuLevelsCopy()
        const [mainMenuItemName] = this.crumbs
        this.levels = { ...menuLevelsCopy[mainMenuItemName] }
        const newLevels = { ...this.levels }
        const configKey = this.crumbs.join('.')
        const [code] = sub[configKey]
        this.levelConfigKey = this.crumbs.join('.')
        this.levelsConfig = getLevelConfig(this.entityType, { configKey, code })
        this.updateNewLevels(this.crumbs, newLevels, this.levelsConfig)
        this.levels = { ...newLevels }
      }
    },
    updateNewLevels(crumbs, newLevels, levelsConfig) {
      const levels = { ...getLevels(levelsConfig) }
      let current = newLevels
      for (const crumb of crumbs.slice(1)) {
        if (current[crumb] === 'menu-item') current[crumb] = { ...levels }
        else if (current[crumb]) current = current[crumb]
      }
    },
    setParam([param, value]) {
      const paramKey = param.split('[')[0]
      const newParams = { ...this.params }

      newParams[paramKey] = [param, value]
      this.params = newParams
    },
    emitChange: util.debounce(function () {
      const values = Object.values(this.params).filter(([key, value]) => value !== '')
      const output = Object.fromEntries(values)

      if (!this.$util.isDeepEqual(output, this.filterParams)) this.$emit('change', output)
    }, 500),
    filtersAction(action) {
      // const actions = {
      //   clearFilters: this.clearFilters,
      //   loadFilters: () => this.$emit('load'),
      //   saveFilters: () => this.$emit('save'),
      //   deleteFilters: ''
      // }
      const actions = {
        clearFilters: this.clearFilters,
        loadFilters: () => this.$emit('load'),
        saveFilters: () => this.$emit('save'),
        deleteFilters: this.clearFilters
      }
      actions[action]()
    },
    clearFilters() {
      this.params = {}
      this.$store.commit('filters/CLEAR_FILTERS', { entityType: this.entityType })
      this.$emit('change')
    },
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
    },
    changeAdvanced() {
      this.clearFilters()
    }
  }
}
</script>
