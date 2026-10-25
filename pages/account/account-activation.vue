<template lang="pug">
.account-compnent
  .w-container
    .form
      .header
        h3 Your account successfully activated
</template>

<script>
export default {
  name: 'AccountActivation',
  mounted() {
    this.$axios
      .post(`${this.$siteConfig.API_URL}/users/api/v1/registration/confirmation`, {
        data: {
          code: this.$route.params.id
        }
      })
      .then(() => {
        setTimeout(() => {
          this.$router.push(this.localePath('/'))
        }, 3000)
      })
      .catch(() => this.$setNotice('error', 'Something went wrong!'))
  }
}
</script>
