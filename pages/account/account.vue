<template lang="pug">
.flex.gap-10
  Sidebar
    //- AccountSidebar

  .wrapper
    //- Breadcrumbs.mb-30(:list="breadcrumbs")

    form.flex.column.bg-light-1.rounded-2xl.px-36.py-30(@submit.prevent)
      h1.fz-25.fw-400(v-if="pageName === '/account/login/'") Log In
      h1.fz-25.fw-400(v-if="pageName === '/account/sign-up/'") Sign Up
      h1.fz-25.fw-400(v-if="pageName === '/account/password/recovery/'") Password Recovery
      h4.fw-400.fz-14.color-gray-5.mt-23(v-if="pageName === '/account/sign-up/'") Forever free. Get access to advanced features.
      FormField.mt-23
        md-outlined-text-field(
          @input="form.email = $event.target.value"
          :value="form.email"
          ref="email"
          label="Email"
          :required="true"
          type="email"
        )
      //- FormField.mt-23(v-if="pageName === '/account/login/' || pageName === '/account/password/recovery/'")
      FormField.mt-23(v-if="pageName === '/account/login/'")
        md-outlined-text-field(
          @input="form.password = $event.target.value"
          :value="form.password"
          label="Password"
          :required="true"
          :type="passwordFormType"
        )
          md-icon-button(@click.prevent="toggleType" slot="trailing-icon")
            md-icon(:style="'width: 16px;'")
              svg(v-if="passwordFormType === 'password'" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor") 
                path(d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z")
              svg(v-if="passwordFormType === 'text'" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                path(d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z")

      template(v-if="pageName === '/account/login/'")
        label.flex.a-center.mt-8.ml--15.w-content.fz-14(:style="'cursor: pointer'")
          md-checkbox(:checked="form.isAgree" @input="form.isAgree = !form.isAgree" touch-target="wrapper")
          | Remember me
        .flex.j-between.mt-10
          md-filled-button(@click="submit") Log in
          nuxt-link(:to="localePath('/account/sign-up/')") 
            md-text-button.mr-14 Sign up

      template(v-else-if="pageName === '/account/sign-up/'")
        .flex.j-between.mt-28
          md-filled-button Create account
          nuxt-link(:to="localePath('/account/login/')") 
            md-text-button.mr-10 Log In

      template(v-else-if="pageName === '/account/password/recovery/'")
        .flex.j-between.mt-28
          md-filled-button Send instructions
          nuxt-link(:to="localePath('/account/login/')") 
            md-text-button.mr-10 Log In
      
      .grid.cols-divide.gap-10.mt-22.mb-20(v-if="pageName === '/account/login/' || pageName === '/account/sign-up/'")
        md-divider.color-gray-3
        .color-gray-4.fz-14(v-if="pageName === '/account/login/'") Or log In with
        .color-gray-4.fz-14(v-else-if="pageName === '/account/sign-up/'") Or sign up with
        md-divider.color-gray-3
      
      .flex.gap-10.a-center(v-if="pageName === '/account/login/' || pageName === '/account/sign-up/'")
        .flex-1.round-3.border.h-56.flex.j-center.a-center
          .flex.gap-10.a-center
            md-icon(:style="'width: 16px;'")
              svg(width="16px" height="16px" viewBox="-3 0 262 262" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" fill="#000000")
                g(id="SVGRepo_bgCarrier" stroke-width="0")
                g(id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round")
                g(id="SVGRepo_iconCarrier")
                  path(d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" fill="#4285F4")
                  path(d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1" fill="#34A853")
                  path(d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782" fill="#FBBC05")
                  path(d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251" fill="#EB4335")
            p.fz-14.m-0 Google
        .flex-1.round-3.border.h-56.flex.j-center.a-center
          .flex.gap-10.a-center
            svg(width="16px" height="16px" viewBox="0 0 2499.6 2500" xmlns="http://www.w3.org/2000/svg")
              path(d="m1187.9 1187.9h-1187.9v-1187.9h1187.9z" fill="#f1511b")
              path(d="m2499.6 1187.9h-1188v-1187.9h1187.9v1187.9z" fill="#80cc28")
              path(d="m1187.9 2500h-1187.9v-1187.9h1187.9z" fill="#00adef")
              path(d="m2499.6 2500h-1188v-1187.9h1187.9v1187.9z" fill="#fbbc09")
            p.fz-14.m-0 Microsoft

      nuxt-link.color-gray-4.fz-14.mt-27.mb-3(v-if="pageName === '/account/login/'" :to="localePath('/account/password/recovery/')") Forgot password?
      p.fz-14.mb-0.mt-27.lh-20(v-else-if="pageName === '/account/sign-up/'") By continuing, you acknowledge that you understand and agree to the 
        nuxt-link.color-blue-7(:to="localePath('/info/pages/documents-terms-of-service-1/')") Terms of Use 
        | and 
        nuxt-link.color-blue-7(:to="localePath('/info/pages/documents-privacy-policy-2/')") Privacy Policy.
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
