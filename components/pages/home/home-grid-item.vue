<template lang="pug" functional>
.home-grid-item-component.c-pointer(
  :class="`theme-${props.colors && props.colors.length ? props.colors[props.index] : ''}`"
  :to="props.localePath(props.config.href || '/')"
)
  img.w-100(:src="props.config.image" :alt="props.config.name")
  .name.fw-600 {{ props.config.name }}
  .text {{ props.config.text }}
  nuxt-link.fw-400.mt-auto.color-blue-7(:to="props.localePath(props.config.href || '/')") Read more
</template>

<script>
export default {
  name: 'HomeGridItem',
  props: {
    config: Object,
    localePath: Function,
    colors: Array,
    index: Number
  }
}
</script>
