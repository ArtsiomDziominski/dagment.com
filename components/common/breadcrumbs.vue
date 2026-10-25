<template lang="pug">
.breabcrumbs-component.flex.j-between.a-center
  .breabcrumbs-wrapper.flex.gap-4.a-center
    div.relative
      md-icon-button(id="breadcrumbs-menu" @click="toggleFilterMenu")
        md-icon
          svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#373737")
            path(d="M240-400q-33 0-56.5-23.5T160-480q0-33 23.5-56.5T240-560q33 0 56.5 23.5T320-480q0 33-23.5 56.5T240-400Zm240 0q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm240 0q-33 0-56.5-23.5T640-480q0-33 23.5-56.5T720-560q33 0 56.5 23.5T800-480q0 33-23.5 56.5T720-400Z")
      client-only
        VBreadcrumbsMenu(
          :menu="list.slice(0, -1)"
          :anchor='"breadcrumbs-menu"'
          :open="isFilterMenuOpen"
          @close="handleMenuClose"
        )

    md-icon.bread-crumbs
      svg(xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#7f7f7f")
        path(d="M522-480 333-669l51-51 240 240-240 240-51-51 189-189Z")
    h1.fw-400(v-if="list.length") {{ list[list.length - 1] }}
  md-filled-tonal-icon-button(
    v-if="hasButton"
    @click="$store.commit('toggleSidebar')"
    v-tooltip="$store.state.isSidebarShow ? 'Hide menu' : 'Show menu'"
    :style="'--md-filled-tonal-icon-button-container-color: ' + ($store.state.isSidebarShow ? '#cfe5f8' : '#efefef')"
  )
    md-icon
      svg(xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor")
        path(d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z")
</template>

<script>
export default {
  name: 'Breadcrumbs',
  props: {
    list: Array,
    hasButton: {
      type: Boolean,
      default: true
    },
    mobileMenuButton: Boolean
  },
  data: () => ({
    isFilterMenuOpen: false
  }),
  methods: {
    toggleFilterMenu() {
      this.isFilterMenuOpen = !this.isFilterMenuOpen
    },
    handleMenuClose() {
      this.isFilterMenuOpen = false
    }
  }
}
</script>
