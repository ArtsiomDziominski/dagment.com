<template lang="pug">
//- label.textarea-component(:class="[{ focus: isFocus }]")
//-   textarea(
//-     rows="4"
//-     :placeholder="placeholder"
//-     :value="value"
//-     @input="$emit('input', $event.target.value)"
//-     @focus="focus"
//-     @blur="blur"
//-   )
md-outlined-text-field(
  :rows="rows"
  :placeholder="placeholder"
  :value="value"
  @input="$emit('input', $event.target.value)"
  @focus="focus"
  @blur="blur"
  type="textarea"
)
</template>

<script>
export default {
  name: 'TextAreaComponent',
  props: {
    placeholder: String,
    value: {
      type: [String, Number],
      default: ''
    },
    rows: {
      type: Number,
      default: 3
    }
  },
  data() {
    return {
      isFocus: false
    }
  },
  methods: {
    focus() {
      this.isFocus = true
    },
    blur() {
      this.isFocus = false
    }
  }
}
</script>
