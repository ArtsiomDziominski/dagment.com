<script setup>
import DynamicHeaderDropdown from '@/components/global/header/dynamic-header-dropdown.vue'
import HeaderSeoLinks from '@/components/global/header/header-seo-links.vue'
import navigationTree from './navigation-tree'

const isOpen = ref(false)

const toggleHeaderMenu = () => (isOpen.value = !isOpen.value)
const handleMenuClose = () => (isOpen.value = false)
</script>

<template lang="pug">
  .header-menu-component
    HeaderSeoLinks(v-show="false" :menu="navigationTree")
    .flex.a-center.j-center.h-100.relative
      md-icon-button(@click="toggleHeaderMenu" id="header-menu")
        md-icon(v-if="isOpen")
          svg(mlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z")
        md-icon(v-else)
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z")
      client-only
        DynamicHeaderDropdown(
          :menu="navigationTree"
          :anchor="'header-menu'"
          :open="isOpen"
          @close="handleMenuClose"
        )
        
</template>
