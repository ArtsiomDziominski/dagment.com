<template lang="pug">
Pricing(:products="products")
</template>

<script>
import Pricing from '@/components/pages/pricing/pricing.vue'
export default {
  name: 'PricingPage',
  components: {
    Pricing
  },
  async asyncData({ $api }) {
    const products = await $api('getProducts').then((res) => res.data).catch(() => [])
    return { products: Array.isArray(products) ? products : [] }
  }
}
</script>
