<template lang="pug">
  .side-sheet(v-if="sideSheet" :class="{'active': sideSheet}")
    .side-sheet__header
      md-icon-button(@click="close")
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
            path(d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z")
</template>

<script>
import { clearAllBodyScrollLocks } from 'body-scroll-lock'
import { disableBodyScroll } from 'body-scroll-lock'

export default {
  watch: {
    sideSheet(val) {
      if (val)
        setTimeout(() => {
          disableBodyScroll(this.$refs.window)
        }, 0)
    },
    $route() {
      this.close()
    }
  },
  computed: {
    sideSheet: ({ $store }) => $store.state.sideSheet
  },
  methods: {
    close() {
      clearAllBodyScrollLocks()
      this.$store.commit('setSideSheet', null)
    }
  }
}
</script>
