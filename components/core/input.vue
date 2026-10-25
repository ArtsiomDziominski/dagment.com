<template lang="pug">
label.input-component(:class="classes")
  .input-label {{ placeholder }}
  .input-prepend(v-if="prependInner")
    vIcon(:name="prependInner" size="16")
  input(
    :type="computedType"
    :value="value"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :placeholder="placeholder"
    :style="{ padding: prependInner ? '0 16px 0 8px' : null }"
    @blur="blur()"
    @focus="focus()"
    @input="$emit('input', $event.target.value)"
    @change="$emit('change', $event.target.value)")
  .icon-container(class="-translate-x-10px")
    vIconBtn(v-if="isClearableIconVisible" type="circle" icon="cancel" @click="clear")
    vIconBtn(v-else-if="type === 'password'" type="circle" :icon="passwordIcon" @click="isPasswordVisible = !isPasswordVisible")
</template>

<script>
export default {
  name: 'InputComponent',
  props: {
    type: String,
    readonly: Boolean,
    disabled: Boolean,
    required: Boolean,
    size: String,
    placeholder: {
      type: String,
      default: 'Any value'
    },
    value: {
      type: [String, Number],
      default: ''
    },
    clearable: Boolean,
    prependInner: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      isFocus: false,
      isPasswordVisible: false
    }
  },
  computed: {
    classes() {
      return {
        [`size-${this.size}`]: this.size,
        focus: this.isFocus,
        disabled: this.disabled,
        filled: !!this.value,
        ['has-icon']: this.isClearableIconVisible || this.type === 'password'
      }
    },

    computedType() {
      if (this.type === 'password') return this.isPasswordVisible ? 'text' : 'password'
      return this.type
    },

    passwordIcon() {
      return this.isPasswordVisible ? 'visibility' : 'visibility_off'
    },

    isClearableIconVisible() {
      return this.clearable && this.value
    }
  },
  methods: {
    clear() {
      this.$emit('input', '')
    },
    focus() {
      this.isFocus = true
      this.$emit('focus')
    },
    blur() {
      this.isFocus = false
      this.$emit('blur')
    }
  }
}
</script>
