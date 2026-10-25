<script setup>
import DynamicHeaderMenu from '@/components/global/header/dynamic-header-menu.vue'

defineProps({
  menu: Array
})

const handleClose = () => {
  emit('close')
}

const emit = defineEmits(['action'])

const active = ref(null)

const mouseEnter = (item) => {
  const hasChildren = item.children
  if (hasChildren) active.value = item
  else active.value = null
}
</script>

<template lang="pug">
div
  div(v-for="(item, index) in menu" :key="item.label" @mouseenter="mouseEnter(item)")
    md-menu-item.mw-content.w-100(v-if="item.href")
      nuxt-link.item.flex.a-center.j-between.transition.h-46(:to="localePath(item.href)" exact-active-class="active" :rel="item.rel" slot="headline") {{ item.label }}
    md-sub-menu(v-else)
      md-menu-item.mw-content.w-100(slot="item")
        div.flex.a-center.gap-15.j-between.color-gray-5.h-46(slot="headline") {{ item.label }}
          vIcon(v-if="item.children" name="arrow_right").color-gray-2
      md-menu(slot="menu" :fixed="true" :positioning="'fixed'" v-if="active?.label === item.label && item.children")
        DynamicHeaderMenu(:menu="active.children")
</template>
