<template lang="pug">
footer.footer-component
  .copyright
    nuxt-link(:to="localePath('/')")
      b Dagment Corporation
    |  — Delaware, United States
  .links
    nuxt-link(:to="localePath('/info/pricing/')") Pricing
    nuxt-link(:to="localePath('/info/contact-us/')") Contact
    nuxt-link(:to="localePath('/info/pages/documents-terms-of-service-1/')") Terms of Service
    nuxt-link(:to="localePath('/info/pages/documents-privacy-policy-2/')") Privacy Policy
    nuxt-link(:to="localePath('/info/pages/documents-cookie-policy-3/')") Cookies
</template>

<script>
export default {
  name: 'Footer'
}
</script>
