<template lang="pug">
transition(name="notice")
  .notice-component(v-if="notice" :class="notice.type" v-html="notice.payload")
</template>

<script>
export default {
  name: 'Notice',
  computed: {
    notice() {
      return this.$store.state.notice
    }
  },
  watch: {
    notice(val) {
      if (val) {
        setTimeout(() => {
          this.$setNotice(null)
        }, 2500)
      }
    }
  }
}
</script>
