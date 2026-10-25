<template lang="pug">
.p-30
  .flex.column.a-center.pt-100.pb-100.px-30.bg-light-1.rounded-2xl
    template(v-if="error.statusCode === 404")
      h1.mb-25.fz-84 404
      .mb-45.color-gray-2.fz-24.ta-center The requested page was not found on this website
      nuxt-link(:to="localePath('/')")
        md-filled-button Go home
    template(v-else)
      h1.mb-25 Oops, something went wrong.
      nuxt-link(:to="localePath('/')")
        md-filled-button Go home
</template>

<script>
export default {
  name: 'LayoutError',
  props: ['error'],
  head() {
    return {
      title: this.error.statusCode === 404 ? '404' : this.$siteConfig.SITE_TITLE
    }
  }
}
</script>
