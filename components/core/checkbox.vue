<template lang="pug" functional>
label
  md-checkbox(
    @click.stop="$options.click(props.value, props.disabled, listeners, $event)"
    :id="data.attrs.id"
    :checked="props.value"
    :disabled="props.disabled"
    :indeterminate="props.indeterminate"
    aria-label="Select checkboxes"
  )
  .text(v-if="$slots.default")
    slot
</template>

<script>
export default {
  props: {
    value: Boolean,
    disabled: Boolean,
    indeterminate: Boolean
  },
  click(value, disabled, listeners, event) {
    event.preventDefault()

    if (disabled) {
      return
    }
    const newVal = !value
    const { click, input, change } = listeners

    if (click) {
      click()
    }
    if (input) {
      input(newVal)
    }
    if (change) {
      change(newVal)
    }
  }
}
</script>

<!-- <template lang="pug" functional>
.checkbox-component(
  @click.stop="$options.click(props.value, props.disabled, listeners)"
  :id="data.attrs.id"
  :class="`${$options.classes(props.value, props.disabled)} ${data.staticClass} ${data.class}`"
)
  .box
    vIcon(:name="props.icon" size="16")
  .text(v-if="$slots.default")
    slot
</template>

<script>
export default {
  props: {
    value: Boolean,
    disabled: Boolean,
    icon: {
      type: String,
      default: 'check'
    }
  },
  classes(value, disabled) {
    let classes = ''

    if (value) {
      classes += 'active '
    }
    if (disabled) {
      classes += 'disabled '
    }

    return classes
  },
  click(value, disabled, listeners) {
    if (disabled) {
      return
    }
    const newVal = !value
    const { click, input, change } = listeners

    if (click) {
      click()
    }
    if (input) {
      input(newVal)
    }
    if (change) {
      change(newVal)
    }
  }
}
</script> -->
