<template lang="pug">
.details-item-dropdown-component(:id="anchor")
  .toggler(@click="toggle")
    vIcon(name="more_vert")

  PortalWrapper(:anchor="`#${anchor}`" to="details" side="right" :disabled="!isOpen")
    .details-item-dropdown-container.flex.column(v-if="isOpen" v-outside="outside")
      nuxt-link.dropdown-option(
        v-for="([name, href], index) in options"
        :key="index"
        theme="blue"
        stretch
        target="_blank"
        :to="localePath(href)"
      ) {{ name }}
</template>

<script>
import PortalWrapper from '@/components/common/portal-wrapper.vue'

export default {
  name: 'DetailsDropdown',
  components: {
    PortalWrapper
  },
  props: {
    anchor: String,
    options: Array
  },
  data() {
    return {
      isOpen: false
    }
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
