<template lang="pug">
  .tabs-component
    .tabs-list
      nuxt-link.tab(v-for="([label, title, href], index) in tabsList" :key="index" :to="localePath(href)" active-class="active") {{ label }}
    vDropdown.dropdown-menu(v-if="dropdownTabs.length" scrollable)
      template(#activator)
        vIconBtn(icon="more_horiz" type="circle")
      template(#list)
        nuxt-link.tab-overflow(v-for="([label, title, href], index) in dropdownTabs" :key="index" :to="localePath(href)") {{ label }}
</template>

<script>
export default {
  name: 'VTabs',
  props: {
    tabs: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    tabsList() {
      return this.tabs.slice(0, 6)
    },
    dropdownTabs() {
      return this.tabs.slice(6)
    }
  }
}
</script>
