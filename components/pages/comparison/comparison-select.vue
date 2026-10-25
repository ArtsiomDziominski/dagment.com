<template lang="pug">
#comparison-select.comparison-select-component
  vButton(
    v-tooltip="'Compare'"
    size="1"
    theme="white"
    icon="compare_arrows"
    :disabled="disabled && !comparisonItems.length"
    @click="toggle"
  )
    .flex.a-center.gap-5
      div Compare
      .count-badge.fz-10(v-if="comparisonItems.length") {{ comparisonItems.length }}
      vIcon(name="expand_more" size="16")

  PortalWrapper(anchor="#comparison-select" :disabled="!isOpen")
    .comparison-dropdown.absolute.flex.column(v-if="isOpen" v-outside="outside")
      .comparison-option(theme="blue" @click="$emit('addToComparison')") Add to comparison
      nuxt-link.comparison-option(theme="blue" stretch :to="localePath('/companies/comparison/')") View comparison
      .comparison-option(theme="blue" stretch @click="$store.commit('comparison/clear')") Clear comparison
</template>

<script>
import PortalWrapper from '@/components/common/portal-wrapper.vue'

export default {
  name: 'ComparisonSelect',
  components: {
    PortalWrapper
  },
  props: {
    disabled: Boolean
  },
  data() {
    return {
      isOpen: false
    }
  },
  computed: {
    comparisonItems: ({ $store }) => $store.state.comparison.items
  },
  methods: {
    toggle() {
      setTimeout(() => {
        this.isOpen = !this.isOpen
      }, 0)
    },
    outside() {
      if (this.isOpen) this.isOpen = false
    }
  }
}
</script>
