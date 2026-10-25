<template lang="pug">
label.radio-input-component.flex.a-center(:class="[`theme-${theme}`]")
  input(type="radio" :checked="shouldBeChecked" :value="value" @change="updateInput")
  span.input
  slot
</template>

<script>
export default {
  name: 'RadioInputComponent',
  model: {
    event: 'change'
  },
  props: {
    theme: {
      type: String,
      default: 'default'
    },
    value: {
      type: [String, Number],
      default: ''
    },
    val: {
      type: [String, Number],
      default: ''
    }
  },
  computed: {
    shouldBeChecked() {
      if (typeof this.value === 'string') {
        return String(this.val) === String(this.value)
      } else {
        return Number(this.val) === Number(this.value)
      }
    }
  },
  methods: {
    updateInput() {
      this.$emit('change', this.val)
    }
  }
}
</script>
