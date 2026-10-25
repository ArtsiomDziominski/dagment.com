<script>
export default {
  name: 'PricingFaq',
  data() {
    return {
      active: [],
      list: [
        [
          'Can I cancel, upgrade, or downgrade my subscription anytime?',
          'Yes. You can cancel, upgrade, or downgrade your subscription in your Account anytime. Cancellations and downgrades will take effect at the end of the current subscription, while upgrades will take effect immediately.'
        ],
        [
          'What are Dagment credits?',
          'Credits are the local currency used to purchase Dagment services.'
        ],
        [
          'Do unused credits roll over to the next month?',
          'No. Credits are deducted at the end of the subscription period.'
        ],
        [
          'Does Dagment work with large enterprises?',
          'Yes, we work with large businesses and enterprises that require a large amount of data and / or services, as well as specific features and custom data or reports. Please contact our support or sales team to discuss Custom plans.'
        ]
      ]
    }
  },
  methods: {
    toggle(index) {
      if (this.active.includes(index)) this.active = this.active.filter((a) => a !== index)
      else this.active.push(index)
    }
  }
}
</script>

<template lang="pug">
.flex.column.bg-light-1.rounded-2xl
  h2.px-20.pt-25.fz-25.fw-400 Frequently asked questions
  .flex.column.gap-10.pl-20.pr-10.py-20.c-pointer(
    v-for="([title, description], index) in list"
    :key="title"
    :class="index !== 0 ? 'pricing-faq-item' : ''"
    @click="toggle(index)"
  )
    .flex.a-center.j-between
      .fw-700.fz-15 {{ title }}
      md-icon(v-if="active.includes(index)")
        svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
          path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")
      md-icon(v-else)
        svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
          path(d="M480-333 240-573l51-51 189 189 189-189 51 51-240 240Z")
    .fz-14(v-show="active.includes(index)") {{ description }}
</template>

<style scoped>
h2 {
  letter-spacing: 0.6px;
  @media (max-width: 768px) {
    font-size: 23px;
  }
}
</style>
