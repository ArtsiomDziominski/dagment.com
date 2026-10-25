<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .dashboard-container
    .content-container
      .flex.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Security Settings
        md-filled-tonal-icon-button(
          @click="openSideSheet"
          v-tooltip="$store.state.isSidebarShow ? 'Hide filters' : 'Show filters'"
          :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
        )
          md-icon
            svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
              path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")

      form.flex.column.mw-460.mb-26(@submit.prevent)
        FormField.mt-16
          md-outlined-text-field(
            :value="email"
            type="text"
            ref="email"
            disabled
          )
        FormField.mt-23
          md-outlined-text-field(
            :value="password"
            @input="password = $event.target.value"
            label="New Password"
            ref="password"
            :type="passwordFormType"
          )
            md-icon-button(@click="toggleType('password')" slot="trailing-icon")
              md-icon(:style="'width: 16px;'")
                svg(v-if="passwordFormType === 'password'" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor") 
                  path(d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z")
                svg(v-if="passwordFormType === 'text'" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                  path(d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z")
        FormField.mt-23
          md-outlined-text-field(
            :value="repeatPassword"
            @input="repeatPassword = $event.target.value"
            label="Confirm New Password"
            ref="repeatPassword"
            :type="newPasswordFormType"
          )
            md-icon-button(@click="toggleType('repeatPassword')" slot="trailing-icon")
              md-icon(:style="'width: 16px;'")
                svg(v-if="newPasswordFormType === 'password'" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor") 
                  path(d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z")
                svg(v-if="newPasswordFormType === 'text'" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
                  path(d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z")

      md-filled-button(@click="save") Save changes
</template>

<script>
import FormField from '@/components/common/form-field.vue'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'

export default {
  components: {
    FormField,
    Sidebar,
    DashboardSidebar
  },
  data() {
    return {
      email: '',
      password: '',
      repeatPassword: '',
      passwordFormType: 'password',
      newPasswordFormType: 'password',
      sections: dashboardSections
    }
  },
  created() {
    this.email = this.$store.state.auth.user.email
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    toggleType(value) {
      if (value === 'password') {
        if (this.passwordFormType === 'password') {
          this.passwordFormType = 'text'
        } else {
          this.passwordFormType = 'password'
        }
      }
      if (value === 'repeatPassword') {
        if (this.newPasswordFormType === 'password') {
          this.newPasswordFormType = 'text'
        } else {
          this.newPasswordFormType = 'password'
        }
      }
    },
    save() {
      if (!this.password || this.password !== this.repeatPassword) {
        this.$setNotice('error', 'Something went wrong!')
        return
      }

      this.$api('patchUser', {
        data: {
          new_password: this.password
        }
      })
        .then(() => {
          this.$setNotice('success', 'Your password has been successfully changed!')
        })
        .catch(() => {
          this.$setNotice('error', 'Something went wrong!')
        })
    }
  }
}
</script>
