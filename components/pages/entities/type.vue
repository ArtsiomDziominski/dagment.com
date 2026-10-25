<template lang="pug">
.lists-type-component.flex
  Sidebar
  .grow.p-30.overflow-x-auto
    Breadcrumbs.mb-30(:list="breadcrumbs" mobile-menu-button)

    .bg-light-1.round-4
      .flex.gap-5.w-100.p-30
        .shrink-0(class="w-2\/5")
          vTable(ref="table" :items="parsedItems" :headers="headers")
        slot

      //- .flex.column(@mouseover.passive="mouseOver" @mouseout="mouseOut")
        vInput.filter-input(v-if="label" v-model="search" :placeholder="label")
          template(v-slot:icon)
            vIcon.icon(name="search")

      //- Map(
        v-if="hasMap"
        :renderType="renderType"
        :activeCode="activeCode"
        :items="parsedItems.filter((e) => e.icon).map((e) => ({ ...e, icon: e.icon.toUpperCase(), name: e.name.split(' – ')[0] }))"
        @hover="mapHover")
</template>

<script>
import Map from './map'

import Sidebar from '@/components/global/sidebar/sidebar.vue'
import Breadcrumbs from '@/components/common/breadcrumbs.vue'

export default {
  name: 'EntitiesType',
  components: {
    Sidebar,
    Breadcrumbs,
    Map
  },
  props: {
    items: Array,
    headers: Array,
    breadcrumbs: Array
  },
  data() {
    return {
      search: '',
      activeCode: ''
    }
  },
  computed: {
    parsedItems() {
      const search = this.search.toLowerCase()

      if (search && this.renderType === 'legal-entity-list-type-industry') {
        return this.items.filter((e) => this.deepFind(search, e))
      } else if (search) return this.items.filter((e) => e.name.toLowerCase().includes(search))
      return this.items
    }
  },
  methods: {
    deepFind(search, payload) {
      if (Array.isArray(payload)) {
        if (payload.find((e) => e && e.name && e.name.toLowerCase().includes(search))) return true
        let found
        payload.forEach((e) => {
          if (e.childs) {
            if (!found) {
              found = this.deepFind(search, e.childs)
            }
          }
        })
        return found
      } else if (payload.name.toLowerCase().includes(search)) return true
      return this.deepFind(search, payload.childs)
    },
    mouseOver(e) {
      if (!this.hasMap || !this.parsedItems.length) return

      const target = e.target
      const rows = Array.from(this.$refs.table.$el.querySelectorAll('tbody tr'))
      let index

      if (target && rows) index = rows.findIndex((e) => e === target.closest('tr'))

      if (![-1, null].includes(index)) this.activeCode = this.parsedItems[index].icon.toUpperCase()
      else this.activeCode = ''
    },
    mouseOut() {
      this.activeCode = ''
    },
    mapHover(code = '') {
      this.activeCode = code
    }
  }
}
</script>
