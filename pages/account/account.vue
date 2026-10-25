<template lang="pug">
.flex.gap-10
  Sidebar
    //- AccountSidebar

  .wrapper account page
    //- Breadcrumbs.mb-30(:list="breadcrumbs")
</template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
// import AccountSidebar from '@/components/global/sidebar/menu/account.vue'
import FormField from '@/components/common/form-field.vue'

import links from '@/helpers/data/links.js'

export default {
  name: 'Account',
  layout: 'login',
  components: {
    Breadcrumbs,
    Sidebar,
    // AccountSidebar,
    FormField
  },
  data() {
    return {
      pageName: null,
      h1: null,
      form: {
        email: '',
        password: '',
        isAgree: false
      },
      passwordFormType: 'password',
      links
    }
  },
  computed: {
    breadcrumbs() {
      return [
        {
          name: 'Account',
          href: '/account/login/'
        },
        this.h1
      ]
    }
  },
  created() {
    if (this.$store.state.auth.user) {
      this.$router.push(this.localePath('/dashboard/'))
    }
    const h1 = {
      '/account/login/': 'Sign in',
      '/account/sign-up/': 'Register',
      '/account/password/recovery/': 'Password recovery'
    }

    this.pageName = this.getRouteBaseName()
    this.h1 = h1[this.pageName]
  },
  async mounted() {
    // this.$refs.email.$el.focus()
    // await import('@material/web/button/filled-button.js')
    // await import('@material/web/icon/icon.js')
    // await import('@material/web/divider/divider.js')
    // await import('@material/web/iconbutton/icon-button.js')
    // await import('@material/web/textfield/outlined-text-field.js')
  },
  methods: {
    toggleType() {
      if (this.passwordFormType === 'password') {
        this.passwordFormType = 'text'
      } else {
        this.passwordFormType = 'password'
      }
    },
    submit() {
      const funcs = {
        '/account/login/': this.signIn,
        '/account/sign-up/': this.signUp,
        '/account/password/recovery/': this.forgotPassword
      }
      funcs[this.pageName]()
    },
    signIn() {
      const { email, password } = this.form

      if (!email || !password) {
        return
      }

      this.$store
        .dispatch('auth/authentication', {
          data: {
            email,
            password
          }
        })
        .catch(() => {})
    },
    signUp() {
      const { email, password, isAgree } = this.form

      if (!isAgree || !email || !password) {
        this.$setNotice('error', 'Fill all required fields!')
        return
      }

      const cookieUid = this.$cookie.get('uid')
      const cookieUTM = this.$cookie.get('UTM')
      let utm = {}

      if (cookieUTM) {
        utm = cookieUTM
      }

      this.$store
        .dispatch('auth/register', {
          data: {
            uid: cookieUid,
            email,
            password,
            receive_news: true,
            utm_parameters: utm,
            domain: this.$siteConfig.DOMAIN
          }
        })
        .catch(() => {})
    },
    forgotPassword() {
      const { email } = this.form

      if (!email) {
        return
      }

      this.$api('postPasswordRecovery', {
        data: {
          email
        }
      })
        .then(() =>
          this.$setNotice('success', 'We have sent link for changing password to your email!')
        )
        .catch(() => this.$setNotice('error', 'Something went wrong!'))
    }
  }
}
</script>
