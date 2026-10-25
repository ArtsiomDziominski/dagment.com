<template lang="pug">
.chip-component(:class="[`theme-${theme}`, `color-${color}`]")
  slot
</template>

<script>
export default {
  name: 'ChipComponent',
  props: {
    hasIcon: {
      type: Boolean,
      default: false
    },
    label: {
      type: String,
      default: 'chip_label'
    },
    color: {
      type: String,
      default: ''
    },
    theme: {
      type: String,
      default: 'green'
    }
  }
}
</script>
