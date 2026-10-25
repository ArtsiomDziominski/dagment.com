<template lang="pug">
.account-compnent
  .w-container
    form.form(@submit.prevent="changePassword")
      .header
        h3 Password recovery
      vInput.input(v-model="password" :required="true" placeholder="Enter new password")
      vButton(theme="blue" :disabled="isButtonDisabled") Change password
</template>

<script>
export default {
  name: 'PasswordRecovery',
  data() {
    return {
      password: '',
      isButtonDisabled: false
    }
  },
  methods: {
    changePassword() {
      this.isButtonDisabled = true
      this.$axios
        .post(
          `${this.$siteConfig.USER_API_URL}/users/api/v1/password_recovery/recovery?code=${this.$route.params.id}`,
          {
            data: {
              password: this.password,
              code: this.$route.params.id
            }
          }
        )
        .then(() => {
          this.$setNotice('success', 'Your password successfully changed!')
          setTimeout(() => {
            this.$router.push(this.localePath('/'))
          }, 2000)
        })
        .catch(() => this.$setNotice('error', 'Something went wrong!'))
    }
  }
}
</script>
