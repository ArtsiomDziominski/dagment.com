<template lang="pug">
.sub-nav-component.flex
  .tab(
    v-for="(tab, tabIndex) in tabs"
    :class="[{ active: tabIndex === activeTab }, { disabled: tab.disabled }]"
    @click="setTab(tabIndex)"
  ) {{ tab.name || tab }}
</template>

<script>
export default {
  name: 'SubNav',
  props: {
    tabs: {
      type: Array,
      default: () => []
    },
    activeTab: {
      type: Number,
      default: 0
    }
  },
  methods: {
    setTab(index) {
      if (this.tabs[index].href) {
        this.$router.push(this.localePath(this.tabs[index].href))
      } else {
        this.$emit('change', index)
      }
    }
  }
}
</script>
