<template lang="pug">
.share-popup-component.flex.column
  .mb-30 Use the link below to share that page
  .fw-700.mb-15 Public link
  vInput.input(
    :value="`https://${this.$siteConfig.DOMAIN}${this.$route.fullPath}`"
    :readonly="true"
  )
</template>

<script>
export default {
  name: 'SharePopupComponent'
}
</script>
