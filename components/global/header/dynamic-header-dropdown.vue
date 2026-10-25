<script setup>
import DynamicHeaderMenu from '@/components/global/header/dynamic-header-menu.vue'

defineProps({
  menu: Array,
  anchor: String,
  open: Boolean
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

<template lang="pug">
md-menu(
  :anchor="anchor"
  :fixed="true"
  :open="open"
  :has-overflow="true"
  :quick="false"
  :positioning="'fixed'"
  @closed="handleClose"
)
  DynamicHeaderMenu(:menu="menu" @action="action => emit('action', action)")
</template>
