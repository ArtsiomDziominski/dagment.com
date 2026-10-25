<template lang="pug">
.sidebar-col
  .sidebar-title
    div Data selection

  template(v-if="levels.length")
    .sidebar-menu-item.flex.j-between.active(@click="removeLevel(levels.length - 1)")
      div {{ lastLevel }}
      vIcon.color-gray-2(class="translate-x-10px" name="arrow_left")
    .sidebar-menu-item(v-for="(id, name) in currentLevel" @click.capture="select(id, name, levels[0])")
      vCheckbox(:value="headers.some((a) => a.id === id)") {{ name }}

  template(v-else)
    .sidebar-menu-item(v-for="(value, name) in menu" @click="setMenuItem(name)")
      vCheckbox.mr-10(
        :value="menuSelectedCount[name] > 0"
        :icon="menuMaxCount[name] > menuSelectedCount[name] ? 'remove' : 'check'"
        @click="selectAll(name)")
      div {{ name }}
      .dot-status.ml-auto(v-if="menuSelectedCount[name] > 0" class="translate-x-15px")
        .dot.bg-color-blue-7
</template>

<script>
import { comparisonMenu } from './comparison-menu.js'

export default {
  name: 'ComparisonSidebar',
  props: {
    headers: Array
  },
  data() {
    return {
      levels: [],
      menuMaxCount: {},
      menu: comparisonMenu,
      menuItem: null
    }
  },
  computed: {
    menuSelectedCount() {
      const result = {}
      for (const name in this.menu) {
        result[name] = this.headers.filter((a) => a.key === name).length
      }
      return result
    },
    lastLevel: ({ levels }) => levels[levels.length - 1],
    currentLevel: ({ menuItem, levels }) => {
      if (levels.length === 1) return menuItem
      return {}
    }
  },
  created() {
    this.setMenuMaxCount()
    this.setDefault()
  },
  methods: {
    setMenuMaxCount() {
      const counts = {}
      for (const name in this.menu) {
        counts[name] = Object.values(this.menu[name]).length
      }
      this.menuMaxCount = counts
    },
    setDefault() {
      this.selectAll('Basic data')
    },
    setMenuItem(name) {
      if (name === this.levels[0]) {
        this.removeLevel(0)
        this.menuItem = null
      } else {
        this.menuItem = comparisonMenu[name]
        this.levels = [name]
      }
    },
    select(id, name, key) {
      this.$emit('select', { id, name, key })
    },
    selectAll(menuItemName) {
      const isAllSelected = this.menuSelectedCount[menuItemName] === this.menuMaxCount[menuItemName]
      let uniqItems

      if (isAllSelected) {
        const menuItemHeadersIds = Object.values(this.menu[menuItemName])
        uniqItems = this.headers.filter((a) => !menuItemHeadersIds.includes(a.id))
      } else {
        const headersIds = this.headers.map((a) => a.id)
        const menuItemHeaders = Object.entries(this.menu[menuItemName])
          .map(([name, id]) => ({
            id,
            name,
            key: menuItemName
          }))
          .filter((a) => !headersIds.includes(a.id))
        uniqItems = [...this.headers, ...menuItemHeaders]
      }

      this.$emit('selectAll', this.$util.unique(uniqItems))
    },
    removeLevel(index) {
      this.levels = index === 0 ? [] : this.levels.slice(0, index)
    }
  }
}
</script>
