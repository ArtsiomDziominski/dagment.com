<template lang="pug">
.sidebar-col
  .sticky-col.flex.column
    .sidebar-title
      div.sidebar-title-menu.fz-20.color-dark-5.pt-9.pb-4 Menu
    .flex.column(v-for="(section, index) in sections" :key="index")
      .sidebar-menu-item.flex.j-between(
        :class="{ active: active === section.name }"
        @click="toggleActive(section.name, scroll(section.name))"
      )
        div {{ section.name }}
        div(v-if="section.children")
          md-icon(v-if="active === section.name")
            svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
              path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")
          md-icon(v-else)
            svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
              path(d="M480-333 240-573l51-51 189 189 189-189 51 51-240 240Z")
      template(v-if="activeSectionChildren && section.name === active")
        .sidebar-menu-item.color-gray-3.sub(
          v-for="item in activeSectionChildren"
          @click="scroll(item)"
        )
          div {{ item }}
</template>

<script>
export default {
  props: {
    sections: Array
  },
  data() {
    return {
      active: null
    }
  },
  computed: {
    activeSectionChildren() {
      return this.sections.find((a) => a.name === this.active)?.children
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
    toggleActive(sectionName) {
      this.active = this.active === sectionName ? null : sectionName
    }
  }
}
</script>
