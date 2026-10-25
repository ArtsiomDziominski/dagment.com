<template lang="pug">
.cookies-notify-component(v-show="!isAccepted")
  .w-container.flex.a-center
    p
      | <b>We serve cookies.</b><br />
      | We use tools, such as cookies, to enable essential services and functionality on our site
      | and to collect data on how visitors interact with our site, products and services.
      | <b>By clicking Accept to use this site</b>, you agree to our use of these tools for advertising and analytics.
    .buttons.flex
      vButton(theme="white" @click="accept") Accept
      vButton(theme="white" :to="localePath('/info/pages/documents-cookie-policy-3/')") Learn more
</template>

<script>
export default {
  name: 'CookiesNotifyComponent',
  data() {
    return {
      isAccepted: false
    }
  },
  created() {
    if (this.$cookie.get('cookiesPolicy')) {
      this.isAccepted = true
    }
  },
  methods: {
    accept() {
      this.$cookie.set('cookiesPolicy', 'true', {
        maxAge: 60 * 60 * 24 * 30,
        path: '/'
      })
      this.isAccepted = true
    }
  }
}
</script>
