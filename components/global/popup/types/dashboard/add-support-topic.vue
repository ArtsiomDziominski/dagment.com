<template lang="pug">
.flex.column
  vSelect.mb-25(
    v-model="optionId"
    :options="options"
    :single="true"
    :hasSelectedOption="false"
    :hasSearchInput="false"
    placeholder="Select a support request subject"
  )

  div(v-if='optionId').w-100.flex.column
    md-outlined-text-field.mb-25(
      :value="email"
      type="text"
      ref="email"
      label="Your email"
    )
    vTextArea.mb-25(
      v-model="message"
      :rows="7"
      :placeholder="placeholder"
    )
    .flex.a-center.mb-25(v-if="optionId === '2' && companyPage")
      vCheckbox(v-model="sentCompanyName")
      .flex.a-center.fz-14.ml-12
        div(v-if="companyName") {{ companyName }}

  .flex.j-between(v-if='optionId')
    .flex.shrink-0.gap-20
      md-filled-button(@click="submit") Send request
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
  .flex.j-end.mt-5(v-else)
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'AddSupportTicket',
  data() {
    return {
      name: '',
      optionId: '',
      sentCompanyName: true,
      message: '',
      email: '',
      options: [
        {
          id: '1',
          name: 'I want to request an enhancement'
        },
        {
          id: '2',
          name: 'I want to file a complaint about a company data'
        },
        {
          id: '3',
          name: 'I need other help'
        }
      ]
    }
  },
  created() {
    this.email = this.$store.state.auth.user ? this.$store.state.auth.user.email : ''
  },
  computed: {
    ...mapState({
      companyName: (state) => state.companyName
    }),
    placeholder() {
      if (this.optionId === '1') {
        this.name = 'I want to request an enhancement'
        return 'Describe what enhancements you need'
      }
      if (this.optionId === '2') {
        this.name = 'I want to file a complaint about a company data'
        return 'Describe your complaint'
      }
      if (this.optionId === '3') {
        this.name = 'I need other help'
        return 'Describe your request'
      }
    },
    companyPage() {
      const routeName = this.getRouteBaseName()
      if (routeName.includes('/details/')) return true
      return false
    }
  },
  methods: {
    submit() {
      if (!this.name || !this.message) {
        return
      }

      this.$api('postSupportTopics', {
        data: {
          name: this.name,
          source_type: 'user_dashboard',
          support_messages: {
            message: this.message
          }
        }
      })
        .then(() => {
          this.$store.dispatch('support/getTopics')
          this.$emit('close')
        })
        .catch(() => {})
    }
  }
}
</script>
