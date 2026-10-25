<script setup>
import { computed } from 'vue'

const props = defineProps({
  icon: String,
  to: String,
  type: {
    type: String,
    default: 'default'
  },
  size: {
    type: String,
    default: 'default'
  },
  disabled: Boolean
})

const computedClasses = computed(() => {
  let classes = `icon-btn type-${props.type} size-${props.size} relative flex a-center j-center c-pointer`
  if (props.disabled) classes += ' disabled'
  return classes
})

const tag = computed(() => (props.to ? 'nuxt-link' : 'div'))
const attrs = computed(() => {
  if (props.to) return { to: props.to }
  return {}
})
</script>

<template lang="pug">
  component(:is="tag" v-bind="attrs" :class="computedClasses" @click="$emit('click')")
    vIcon(class="icon" :name="icon" size="20" )
</template>
