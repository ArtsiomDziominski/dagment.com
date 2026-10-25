<template lang="pug" functional>
.icon-component(
  :class="`size-${props.size} ${data.staticClass} ${data.class}`"
  @click="listeners.click ? listeners.click() : ''"
)
  .material-symbols-rounded {{ props.name }}
</template>

<script>
export default {
  name: 'Icon',
  props: {
    name: String,
    size: {
      type: String,
      default: '20'
    }
  }
}
</script>
