<template lang="pug">
.flex
  Sidebar

  .grow.overflow-x-auto
    .pricing-component.grow.p-30
      Breadcrumbs.mb-20(:list="['Pricing and data requests']")
      .flex.column.gap-24.bg-light-1.rounded-2xl.p-30.lh-24
        section
          h2.fz-24.mb-10 How Dagment credits work
          p Dagment uses credits to measure usage. Each product has a unit, such as one company profile or one API call. Multiply the credit cost per unit by the number of units you need.
        section(v-if="products.length")
          h2.fz-20.mb-10 Credits per unit
          ul
            li(v-for="product in products" :key="product.id") {{ product.name }} — {{ product.credits }} credits per {{ product.unit }}
        section
          h2.fz-20.mb-10 Get a quote for company data
          p For a one-time export, tell us which regions and company fields you need and how many records you expect. For API access, include your estimated monthly call volume and how often you plan to refresh the data.
          nuxt-link.color-blue-7(:to="localePath('/info/contact-us/')") Contact Dagment for current rates
</template>

<script>
import Breadcrumbs from '@/components/common/breadcrumbs.vue'
import PricingPricing from './pricing-pricing.vue'
import PricingComparison from './pricing-comparison.vue'
import PricingFaq from './pricing-faq.vue'
import subscriptions from './subscriptions'
import Sidebar from '@/components/global/sidebar/sidebar.vue'

const table = [
  ['Company profile: Basic data', '', '', 'Profile', '20', '1', '50'],
  ['Company profile: Extended data', '', '', 'Profile', '50', '2.5', '20'],
  ['API - Company profile: Basic data', '', '', 'Call', '15', '0.75', '60'],
  ['API - Company profile: Extended data', '', '', 'Call', '20', '1', '50']
]

export default {
  name: 'PricingPage',
  components: {
    Breadcrumbs,
    PricingComparison,
    PricingPricing,
    PricingFaq,
    Sidebar
  },
  props: {
    products: Array
  },
  data() {
    return {
      text: '<b>You choose what to use.</b> Credits are deduced from your balance only for the products you use. Below is a list of products and approximate quantities (lines are calculated individually and are not added up).',
      tooltip:
        '<div class="ta-left">Minimum amount: $39<br><br>Bonus credits will be credited:<br>15% on top-ups over $500<br>25% on top-ups over $1000</div>',
      table,
      form: {
        amount: '39',
        payment_periodicity: '1 month',
        subscription_impact: 'assign_specified_amount'
      },
      items: [],
      subscriptions,
      changeSubscription: [
        {
          name: 'Increase by specified amount',
          id: 'increase_by_specified_amount'
        },
        {
          name: 'Assign specified amount',
          id: 'assign_specified_amount'
        }
      ]
    }
  },
  head() {
    return {
      script: [{ src: 'https://cdn.paddle.com/paddle/paddle.js', async: true }]
    }
  },
  computed: {
    hasSubscription: ({ $store }) => $store.getters['dashboard/hasSubscription'],
    user: ({ $store }) => $store.state.auth.user,
    headers() {
      const estimated = 'Approximate Qty per {amount} USD'
      return ['Product', 'Unit', 'Credits / USD', estimated.replace('{amount}', this.form.amount)]
    },
    hint() {
      const amount = this.form.amount
      let frequency = this.subscriptions.find(
        (a) => a.name === this.form.payment_periodicity
      ).payment_periodicity

      if (frequency === 1) frequency = '1 month'
      else frequency = `${frequency} months`

      const string =
        '{amount} USD will be debited from your account and {amount} credits will be credited to your balance every {frequency} starting this day. You can cancel, upgrade, or downgrade your subscription anytime.'
      return string
        .replaceAll('{amount}', `<b>${amount}</b>`)
        .replaceAll('{frequency}', `<b>${frequency}</b>`)
    }
  },
  methods: {
    submit() {
      if (!this.user) return this.$setPopup('sign-in-to-proceed')

      this.$api('postPayment', {
        data: this.form
      }).then((res) => {
        const { plan_id, pay_link } = res.data
        this.$paddleCheckout({ paddleID: plan_id, pay_link })
      })
    },
    updateAmount(event) {
      const numValue = event.target.value
      const invalidKeys = ['e', 'E', '.', '+', '-']
      if (invalidKeys.includes(numValue)) {
        event.preventDefault()
      }
      if (isNaN(numValue) || numValue < 39) {
        this.form.amount = '39'
      } else {
        this.form.amount = numValue
      }
    },
    ensureMinimum(event) {
      const numValue = event.target.value
      if (isNaN(numValue) || numValue < 39) {
        event.target.value = '39'
      }
    },
    preventInvalidInput(event) {
      const invalidKeys = ['e', 'E', '.', '+', '-']
      if (invalidKeys.includes(event.key)) {
        event.preventDefault()
      }
    },
    updatePeriodicity(value) {
      this.form.payment_periodicity = value
    }
  }
}
</script>

<style scoped>
md-filled-button {
  --md-filled-button-container-height: 56px;
}
h1 {
  letter-spacing: 0.8px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
</style>
