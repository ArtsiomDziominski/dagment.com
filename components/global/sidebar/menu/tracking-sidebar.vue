<template lang="pug">
.sidebar-col
  .sticky-col.flex.column
    .sidebar-title
      div.sidebar-title-menu.fz-20.color-dark-5.pt-9.pb-4 Menu
    .flex.column(v-for="(section, index) in sections" :key="index")
      nuxt-link(v-if="section.href && activeTabHref !== section.href" :to="localePath(section.href)" :title="section.name")
        .sidebar-menu-item.flex.j-between.w-100(
          :class="{ active: (activeTabHref === section.href) && !section.children }"
          @click="scroll(section.name)"
        )
          div.w-100 {{ section.name }}
          div(v-if="section.children")
            md-icon(v-if="isOpenSubMenu")
              svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
                path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")
            md-icon(v-else)
              svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
                path(d="M480-333 240-573l51-51 189 189 189-189 51 51-240 240Z")
      div(v-else)
        .sidebar-menu-item.w-100.flex.j-between(
          :class="{ active: section.href && (activeTabHref === section.href) && !section.children }"
          @click="toggleActive(section, scroll(section.name))"
        )
          div.w-100 {{ section.name }}
          div(v-if="section.children")
            md-icon(v-if="isOpenSubMenu")
              svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
                path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")
            md-icon(v-else)
              svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
                path(d="M480-333 240-573l51-51 189 189 189-189 51 51-240 240Z")
      template(v-if="isOpenSubMenu && section.name === active")
        div(v-for="item in section.children")
          nuxt-link.w-100(v-if="item.href && activeTabHref !== item.href" :to="localePath(item.href)" :title="item.name")
            .sidebar-menu-item.sub(
              :class="{ active: activeTabHref === item.href}"
              @click="scroll(item.name)"
            )           
              div.w-100 {{ item.name }}
          div.w-100(v-else)
            .sidebar-menu-item.sub(
              :class="{ active: activeTabHref === item.href}"
              @click="scroll(item.name)"
            )           
              div.w-100 {{ item.name }}
</template>

<script>
export default {
  props: {
    sections: Array
  },
  data() {
    return {
      active: 'Reports',
      isOpenSubMenu: true
    }
  },
  computed: {
    activeSectionChildren() {
      return this.sections.find((a) => a.name === this.active)?.children
    },
    activeTabHref() {
      const pageName = this.getRouteBaseName()
      return pageName
    }
  },
  methods: {
    scroll(name) {
      const id = `#${name.toLowerCase().replace(/\s/g, '-')}`
      const anchor = document.querySelector(id)
      if (anchor) {
        const height = anchor.offsetTop
        window.scrollTo({
          top: height,
          behavior: 'smooth'
        })
      }
    },
    toggleActive(section) {
      this.active = section.name
      if (section.children) {
        this.isOpenSubMenu = !this.isOpenSubMenu
      }
    }
  }
}
</script>
