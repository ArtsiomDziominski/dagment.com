<script setup>
// import DropDownMenu from '@/components/core/dropdown-menu.vue'
import DynamicMenu from '@/components/core/dynamic-menu.vue'

defineProps({
  menu: Array,
  anchor: String,
  open: Boolean,
  width: String,
  positioning: {
    type: String,
    default: 'popover'
  }
})
const emit = defineEmits(['action'])

const active = ref(null)

const mouseEnter = (item) => {
  const hasChildren = item.children
  if (hasChildren) active.value = item
  else active.value = null
}
const handleClose = () => {
  emit('close')
}
</script>

<!-- <template lang="pug">
  .dropdown-menu-component
    .menu
      .group(v-for="(group, index) in menu" :key="index")
        div(v-for="(item, index) in group" :key="item.label" @mouseenter="mouseEnter(item)")
          .relative(@click="emit('action', item.action)")
            .item
              vIcon.left-icon.color-gray-2(v-if="item.icon" :name="item.icon")
              div {{ item.label }}
            DropDownMenu.dynamic-menu(
              v-if="active?.label === item.label && item.children"
              :menu="active.children"
              @action="emit('action', $event)")
</template> -->
<template lang="pug">
md-menu(
  :anchor="anchor"
  :fixed="true"
  :open="open"
  :has-overflow="true"
  :quick="false"
  :stay-open-on-click="false"
  :positioning="positioning"
  @closed="handleClose"
)
  DynamicMenu(:menu="menu" @action="action => emit('action', action)" :style="`width: ${width}px;`")
</template>
