<script>
export default {
  name: 'PurchasePopup',
  data() {
    return {
      disabled: false
    }
  },
  computed: {
    payload: ({ $store }) => $store.state.popup.payload,
    product: ({ $store, payload }) =>
      $store.state.dashboard.products.find((a) => a.name === payload.productName),
    text: ({ product, payload }) => {
      const quantity = payload.data.quantity
      let credits = product.credits
      if (quantity) credits = quantity * credits
      return payload.text.replaceAll('{credits}', credits)
    }
  },
  methods: {
    confirm() {
      this.disabled = true
      if (this.payload.action) this.payload.action()
      else
        this.$api('postPurchases', {
          data: [{ ...this.payload.data, product_id: this.product.id }]
        })
          .then((res) => {
            if (res.message && res.message !== 'ok') this.$setNotice('error', res.message)
            else {
              if (this.payload.productName === 'Bulk data export: Basic company profile')
                this.$store.commit('bulk-data-export/setReady', true)
              else this.$emit('close')
              this.$store.dispatch('dashboard/getPurchases').catch(() => {})
            }
          })
          .finally(() => (this.disabled = false))
    }
  }
}
</script>

<template lang="pug">
.flex.column
  .mb-23.lh-22(v-html="text")
  .flex.j-between
    .flex.shrink-0.gap-20
      md-filled-button(:disabled="disabled" @click="confirm") Confirm
    .ml-30.mr-10
      md-text-button(@click="$emit('close')") Cancel
</template>
