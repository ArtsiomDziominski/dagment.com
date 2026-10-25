<template lang="pug">
.common-form-field-component
  .label(v-if="!!label") {{ label }}
  slot
</template>

<script>
export default {
  name: 'CommonFormField',
  props: {
    label: String
  }
}
</script>
