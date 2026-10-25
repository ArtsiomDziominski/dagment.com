<script setup>
defineProps({
  menu: Array,
  anchor: String,
  open: Boolean
})

const emit = defineEmits(['action'])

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
  :positioning="'releative'"
  @closed="handleClose"
)
  md-menu-item.mw-content.w-100(v-for="(item, itemIndex) in menu" :key="itemIndex")
    nuxt-link.flex.a-center.gap-15.j-between.transition.h-46(slot="headline" v-if="item.href && item.title" :to="localePath(item.href)" :title="item.title") {{ item.name.charAt(0).toUpperCase() + item.name.slice(1) }}
      md-icon.bread-crumbs
        svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#7f7f7f")
          path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
    div.flex.a-center.gap-15.j-between.h-46(slot="headline" v-else) {{ item.charAt(0).toUpperCase() + item.slice(1) }}
      md-icon.bread-crumbs
        svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#7f7f7f")
          path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
</template>
