<template lang="pug">
.sidebar-component(:class="[{ open: isSidebarShow, 'is-visible-on-mobile': isVisibleOnMobile }, type]")
  transition(name="fade")
    .sidebar-overlay(@click="$store.commit('toggleSidebar', false)")
  SidebarNavigation
  .sidebar-menu(v-if="$slots.default")
    slot
</template>

<script>
import SidebarNavigation from './sidebar-navigation.vue'

export default {
  name: 'Sidebar',
  components: {
    SidebarNavigation
  },
  props: {
    type: String
  },
  data() {
    return {
      isVisibleOnMobile: false
    }
  },
  computed: {
    isSidebarShow() {
      return this.$store.state.isSidebarShow
    }
  },
  watch: {
    isSidebarShow(val) {
      if (window.innerWidth < 768) this.isVisibleOnMobile = val
    }
  },
  beforeMount() {
    this.init()
  },
  beforeDestroy() {
    this.init()
  },
  methods: {
    init() {
      this.$store.commit('toggleSidebar', window.innerWidth >= 768)
    }
  }
}
</script>
