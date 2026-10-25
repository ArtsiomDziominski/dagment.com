<template lang="pug">
.payment-popup-component.flex.column
  .mb-30 Unlock more features and get more benefits. Pay for a year and get 2 months for free.
  .togglers.flex.a-center.f-wrap.mb-30
    .item(@click="select(0)" :class="{ active: activeIndex === 0 }")
      .circle
      span(v-if="plans[0]") {{ plans[0].amount }} USD / month
    .item(@click="select(1)" :class="{ active: activeIndex === 1 }")
      .circle
      span(v-if="plans[1]") {{ plans[1].amount }} USD / year (2 free months)
  .buttons
    vButton(theme="blue" size="1" @click="checkout") Upgrade subscription
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'PaymentPopupComponent',
  data() {
    return {
      activeIndex: 0
    }
  },
  computed: {
    ...mapState({
      payload: (state) => state.popup.payload,
      subscriptions: (state) => state.dashboard.subscriptions
    }),
    plans() {
      return this.subscriptions
        ? this.subscriptions
            .filter((e) => this.payload.title === e.name)
            .sort((a, b) => a.days - b.days)
        : []
    }
  },
  created() {
    const plans = {
      monthly: 0,
      annual: 1
    }
    this.activeIndex = plans[this.payload.planType]
  },
  methods: {
    select(index) {
      this.activeIndex = index
    },
    checkout() {
      const subscriptions = [
        { indexes: [2, 3], name: 'Standard', paddleID: [577781, 577782] },
        { indexes: [4, 5], name: 'Advanced', paddleID: [577783, 577784] },
        { indexes: [6, 7], name: 'PRO', paddleID: [577785, 577786] },
        { indexes: [8, 9], name: 'Ultra', paddleID: [577787, 577788] }
      ]

      const subscription = subscriptions.find((e) => e.name === this.payload.title)

      if (subscription) {
        this.$paddleCheckout({
          orderType: 'subscription',
          paddleID: subscription.paddleID[this.activeIndex],
          objectID: subscription.indexes[this.activeIndex],
          callback: () => {
            this.$emit('close')
          }
        })
      }
    }
  }
}
</script>
