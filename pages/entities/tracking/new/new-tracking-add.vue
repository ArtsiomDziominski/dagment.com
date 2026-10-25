<template lang="pug">
NewTrackingAddEdit(
  :entity-type="entityType"
  :breadcrumbs="breadcrumbs"
  :submit-button="submitButton"
  @submit="submit"
)
  .p-30.mb-30.round-4.c-white(
    v-if="noticeType === 'not-logged-in'"
    :style="{ background: '#c53729' }"
  ) <span class="fw-700"><nuxt-link :to="localePath('/account/login/')">Sign In</nuxt-link></span> or <span class="fw-700"><nuxt-link :to="localePath('/account/sign-up/')">Register</nuxt-link></span> in order to save this monitoring
  .p-30.mb-30.round-4.c-white(
    v-else-if="noticeType === 'not-enough-credits'"
    :style="{ background: '#c53729' }"
  ) You have reached the limit of your current subscription. Please <span class="fw-700"><nuxt-link :to="localePath('/info/pricing/')">upgrade your subscription to continue</nuxt-link></span>.
</template>

<script>
import NewTrackingAddEdit from '@/components/pages/entities/new-tracking-add-edit.vue'

export default {
  name: 'NewTrackingAdd',
  components: {
    NewTrackingAddEdit
  },
  async asyncData({ store }) {
    await store.dispatch('dashboard/getProducts').catch(() => {})
  },
  data() {
    return {
      breadcrumbs: [
        {
          name: 'Companies',
          href: '/companies/search/'
        },
        {
          name: 'New companies',
          href: '/companies/monitoring/new/'
        },
        'Add monitoring'
      ]
    }
  },
  computed: {
    entityType: ({ $entity }) => $entity().type,
    submitButton: ({ noticeType }) => ({
      icon: 'add',
      label: 'Add monitoring',
      tooltip: 'Add new monitoring',
      disabled: Boolean(noticeType)
    }),
    noticeType() {
      const isLoggedIn = this.$store.state.auth.user
      if (isLoggedIn) {
        const { credits } = this.$store.state.dashboard.balance
        const product = this.$store.state.dashboard.products.find(
          (a) => a.name === 'Monitoring: New companies'
        )
        if (product.credits > credits) return 'not-enough-credits'
        return null
      }
      return 'not-logged-in'
    }
  },
  methods: {
    submit({ name, settings }) {
      const action = () => {
        this.$api('postNewTracking', {
          data: {
            type: this.entityType,
            name,
            settings
          }
        })
          .then(() => {
            this.$setNotice('success', 'New monitoring was successully created!')
            setTimeout(() => {
              this.$router.push(this.localePath(`/companies/monitoring/new/`))
            }, 1000)
          })
          .catch(() => {
            this.$setNotice('error', 'Something went wrong!')
          })
      }

      this.$setPopup('purchase-confirmation', {
        action,
        data: {},
        productName: 'Tracking: New companies',
        text: 'You are going to add new company tracking. {credits} credits will be deducted from your account.'
      })
    }
  }
}
</script>
