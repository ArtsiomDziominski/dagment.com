<template lang="pug">
.flex.bg-color-light-4
  Sidebar
    DashboardSidebar(:sections="sections")
  .dashboard-container
    .content-container
      .flex.j-between.a-center
        h1.fz-25.fw-400.color-dark-5 Profile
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
            :value="firstName"
            @input="firstName = $event.target.value"
            label="First name"
            type="text"
            ref="firstName"
          )
            md-icon-button(slot="trailing-icon" v-if="firstName" @click="clearValue('firstName')")
              md-icon(:style="'width: 20px;'")
                svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor") 
                  path(d="m339-288 141-141 141 141 51-51-141-141 141-141-51-51-141 141-141-141-51 51 141 141-141 141 51 51ZM480-96q-79 0-149-30t-122.5-82.5Q156-261 126-331T96-480q0-80 30-149.5t82.5-122Q261-804 331-834t149-30q80 0 149.5 30t122 82.5Q804-699 834-629.5T864-480q0 79-30 149t-82.5 122.5Q699-156 629.5-126T480-96Zm0-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z")
        FormField.mt-23
          md-outlined-text-field(
            :value="lastName"
            @input="lastName = $event.target.value"
            label="Last name"
            type="text"
            ref="lastName"
          )
            md-icon-button(slot="trailing-icon" v-if="lastName" @click="clearValue('lastName')")
              md-icon(:style="'width: 20px;'")
                svg(xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="currentColor") 
                  path(d="m339-288 141-141 141 141 51-51-141-141 141-141-51-51-141 141-141-141-51 51 141 141-141 141 51 51ZM480-96q-79 0-149-30t-122.5-82.5Q156-261 126-331T96-480q0-80 30-149.5t82.5-122Q261-804 331-834t149-30q80 0 149.5 30t122 82.5Q804-699 834-629.5T864-480q0 79-30 149t-82.5 122.5Q699-156 629.5-126T480-96Zm0-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z")
  
        FormField.mt-23
          vSelect(v-model="country" :options="Countries" single placeholder="Country")
  
      md-filled-button(@click="save") Save changes
</template>

<script>
import { mapState } from 'vuex'
import Sidebar from '@/components/global/sidebar/sidebar.vue'
import DashboardSidebar from '@/components/global/sidebar/menu/dashboard-sidebar.vue'
import dashboardSections from '@/components/global/sidebar/menu/dashboard-sidebar'
import FormField from '@/components/common/form-field.vue'

export default {
  components: {
    FormField,
    Sidebar,
    DashboardSidebar
  },
  data() {
    return {
      firstName: '',
      lastName: '',
      country: '',
      sections: dashboardSections
    }
  },
  computed: {
    ...mapState({
      user: (state) => state.auth.user,
      Countries: (state) => state.uno.Countries
    })
  },
  created() {
    this.firstName = this.user.full_name
    this.country = this.user.location_id
  },
  methods: {
    openSideSheet() {
      this.$store.commit('toggleSidebar')
    },
    clearValue(value) {
      if (value === 'firstName') {
        this.$refs.firstName.value = ''
        this.firstName = ''
      }
      if (value === 'lastName') {
        this.$refs.lastName.value = ''
        this.lastName = ''
      }
    },
    save() {
      if (!this.firstName && !this.country) {
        this.$setNotice('error', 'Something went wrong!')
        return
      }

      const data = {}

      if (this.firstName) {
        data.full_name = this.firstName
      }
      if (this.country) {
        data.location_id = this.country
      }

      this.$api('patchUser', {
        data
      })
        .then(() => {
          this.$setNotice('success', 'Your profile has been successfully updated!')
          this.$store.dispatch('auth/getUserProfile').catch(() => {})
        })
        .catch(() => {
          this.$setNotice('error', 'Something went wrong!')
        })
    }
  }
}
</script>
