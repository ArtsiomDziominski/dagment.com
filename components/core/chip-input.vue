<template lang="pug">
label.chip-input-component.flex.a-center.f-wrap(
  :class="[{ focus: isFocus }, { disabled: disabled }]"
)
  vChip.chip(v-for="(chip, index) in chips" :key="index" theme="gray")
    .flex.a-center
      div {{ chip }}
      vIconBtn.ml-5(icon="close" size="16" @click="removeChip(index)")

  .input-field.flex.a-center
    input(
      v-model="tempValue"
      @input="input"
      @focus="focus"
      @blur="blur"
      @keyup="keyup"
      :disabled="disabled"
      :placeholder="label || 'Any value'"
    )
</template>

<script>
export default {
  name: 'ChipInputComponent',
  props: {
    label: String,
    disabled: Boolean,
    value: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      tempValue: '',
      isFocus: false,
      chips: []
    }
  },
  methods: {
    focus() {
      this.isFocus = true
    },
    blur() {
      this.isFocus = false
    },
    keyup(e) {
      if (e.keyCode !== 188) {
        return
      }

      const chips = this.tempValue.split(',')

      if (chips.length) {
        this.chips.push(this.tempValue.replace(',', ''))
        this.tempValue = ''
      }
    },
    removeChip(index) {
      this.chips.splice(index, 1)
      this.$emit('input', [...this.chips, this.tempValue].join(','))
    },
    input(e) {
      this.$emit('input', [...this.chips, this.tempValue].join(','))
    }
  }
}
</script>
