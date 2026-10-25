<script setup>
import { ref } from 'vue'
import DynamicMenu from '@/components/core/dynamic-menu.vue'

const props = defineProps({
  menu: {
    type: Array,
    required: true
  },
  level: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['action'])

const active = ref(null)

const mouseEnter = (item) => {
  const hasChildren = item.children
  if (hasChildren) active.value = item
  else active.value = null
}
</script>

<template lang="pug">
//-       md-sub-menu(v-if="item.children")
//-         md-menu-item(slot="item" @mouseenter="mouseEnter(item)")
//-           div.flex.a-center.gap-10
//-             vIcon.color-gray-2(v-if="item.icon" :name="item.icon")
//-             div.flex.a-center.gap-15(slot="headline") {{ item.label }}
//-               vIcon(name="arrow_right")
div
  template(v-for="(group, groupIndex) in menu")
    template(v-if="groupIndex > 0 && level === 0")
      md-divider.color-gray-3
    
    div(v-for="(item, itemIndex) in group" :key="groupIndex + '-' + itemIndex")
      md-sub-menu(v-if="item.children")
        md-menu-item(slot="item" @mouseenter="mouseEnter(item)")
          div.flex.a-center.gap-10
            vIcon.color-gray-2(v-if="item.icon" :name="item.icon")
            div.flex.a-center.gap-15.j-between.color-gray-5(slot="headline" v-html="item.label")
            vIcon(name="arrow_right")
        
        md-menu(slot="menu" :fixed="true" :positioning="'fixed'")
          DynamicMenu(:menu="item.children" :level="level + 1" @action="action => emit('action', action)")
      
      md-menu-item(v-else @click="emit('action', item.action)" @mouseenter="mouseEnter(item)" :disabled="!!item.disabled")
        div.flex.a-center.gap-10
          vIcon.color-gray-2(v-if="item.icon" :name="item.icon")
          div.flex.a-center.gap-15.j-between.color-gray-5(slot="headline" v-html="item.label")
</template>
