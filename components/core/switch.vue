<template lang="pug">
  label
    md-switch(@click="toggle" :disabled="disabled" aria-label="Switch")
      .label(v-if="$slots.default")
        slot

    //- .switch-component(:class="classes" @click="toggle")
    //-   .label(v-if="$slots.default")
    //-     slot
    //-   .track
</template>

<script>
export default {
  name: 'VSwitch',
  props: {
    value: Boolean,
    disabled: Boolean
  },
  computed: {
    classes() {
      const { value, disabled } = this
      let classes = ''
      if (value) classes += ' active'
      if (disabled) classes += ' disabled'

      return classes
    }
  },

  methods: {
    toggle() {
      if (this.disabled) return
      const newVal = !this.value
      this.$emit('input', newVal)
      this.$emit('change', newVal)
    }
  }
}
</script>
