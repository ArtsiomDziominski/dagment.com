<script setup>
import navigationTree from './navigation-tree'
import utils from '@/helpers/logic/util/util'

defineProps({
  menu: Array
})

const getLinks = (navigationData) => {
  const navigationLinks = []
  const itemsToProcess = [...navigationData]

  while (itemsToProcess.length > 0) {
    const current = itemsToProcess.pop()

    if (current.href) navigationLinks.push(current)
    if (current.children) itemsToProcess.push(...current.children)
  }

  return utils.getUniqueBy(
    navigationLinks.filter((link) => !link.rel && link.href !== '#'),
    'href'
  )
}

const links = getLinks(navigationTree)
</script>

<template lang="pug">
  .header-seo-links
    nuxt-link(v-for="link in links" :to="localePath(link.href)" :key="link.href") {{ link.label }}
</template>
