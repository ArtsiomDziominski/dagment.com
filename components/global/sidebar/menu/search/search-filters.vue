<template lang="pug">
.d-contents.search-filters-component
  .sidebar-col
    .sidebar-title
      div {{ pageType === 'tracking-new' ? 'Conditions' : 'Filters' }}
      vIconBtn(
        v-if="pageType === 'tracking-new'"
        v-tooltip="'Clear conditions'"
        icon="search_off"
        @click="clearParams"
      )
      .flex.gap-20(v-else)
        vIconBtn(v-tooltip="'Save filters'" icon="saved_search" @click="$emit('save')")
        vIconBtn(v-tooltip="'Load filters'" icon="youtube_searched_for" @click="$emit('load')")
        vIconBtn(v-tooltip="'Clear filters'" icon="search_off" @click="clearParams")

    .sidebar-menu-item(
      v-for="item in menu"
      :key="item.name"
      :class="{ active: item.name === crumbs[0] }"
      @click="setMainLevel(item.name)"
    )
      //- vIcon.mr-12(:name="item.icon" size="16")
      div {{ item.name }}
      vIcon.ml-auto.color-green-1(v-if="paramsCodes.includes(item.code)" name="check")

  template(v-if="crumbs.length")
    .sidebar-col
      .sidebar-title.toggler(@click="removeCrumbs(0)")
        div {{ crumbs[0] }}
        vIcon.color-gray-2(name="chevron_left")
      .sidebar-menu-item(
        v-for="(name, index) in crumbs.slice(1)"
        :class="{ active: index === crumbs.length - 2 }"
        @click="removeCrumbs(index + 1)"
      )
        div {{ name }}
        vIcon.color-gray-2.ml-auto(name="chevron_left")

    .sidebar-col
      .sidebar-title.toggler(@click="removeCrumbs(crumbs.length - 1)")
        div {{ lastCrumb }}
        vIcon.color-gray-2(name="chevron_left")
      FiltersFields(
        v-if="currentLevel === 'fields' && fields"
        :fields="fields"
        :param="param"
        :params="params"
        @change="setParam"
      )
      template(v-else v-for="(value, name) in currentLevel")
        .sidebar-menu-item(@click="setSubLevel(name, value)")
          div {{ name }}
          //- vIcon.ml-auto.color-green-1(v-show="" name="check")
</template>

<script>
import FiltersFields from './filters-fields'

import getLevelConfig from './get-level-config/get-level-config'
import getLevels from './get-levels'
import getFields from './get-fields/get-fields'
import util from '@/helpers/logic/util/util'

import getMenu from './menu/get-menu.js'
import getConfig from './menu/get-config'

export default {
  // TODO: merge with search-filters-new
  name: 'SearchFilters',
  components: {
    FiltersFields
  },
  props: {
    initialValue: Object,
    pageType: String,
    entityType: String,
    apiFilters: Object,
    filterParams: Object
  },
  data: () => ({
    menu: null,
    menuConfig: null,
    crumbs: [],
    levels: null,
    levelConfigKey: '',
    levelsConfig: null,
    fields: null,
    params: {},
    param: null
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
    clearParams() {
      this.params = {}
      this.$emit('change', {})
    },
    emitChange: util.debounce(function () {
      const values = Object.values(this.params).filter(([key, value]) => value !== '')
      const output = Object.fromEntries(values)

      if (!this.$util.isDeepEqual(output, this.filterParams)) this.$emit('change', output)
    }, 500)
  }
}
</script>
