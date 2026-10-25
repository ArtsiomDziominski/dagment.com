<!-- <script setup>
import dashboardSidebarData from '@/components/global/sidebar/menu/dashboard-sidebar'

const selected = ref([])

const lastSelected = computed(() => selected.value[selected.value.length - 1])

const addSelected = (item) => selected.value.push(item)

const removeLastSelected = () => {
  selected.value = selected.value.slice(0, selected.value.length - 1)
}
</script>

<template lang="pug">
.sidebar-col
  .sidebar-title Menu

  template(v-if="selected.length")
    .sidebar-menu-item.flex.j-between.active(@click="removeLastSelected")
      div {{ lastSelected.label }}
      vIcon.color-gray-2(class="translate-x-10px" name="arrow_left")
    template(v-for="item in lastSelected.children")
      nuxt-link.sidebar-menu-item(v-if="item.href" :key="item.label" :to="localePath(item.href)" exact-active-class="active")
        div {{ item.label }}
      .sidebar-menu-item(v-else :key="item.label" @click="addSelected(item)")
        div {{ item.label }}

  template(v-else)
    template(v-for="item in dashboardSidebarData")
      nuxt-link.sidebar-menu-item(v-if="item.href" :key="item.label" :to="localePath(item.href)" exact-active-class="active")
        div {{ item.label }}
      .sidebar-menu-item(v-else :key="item.label" @click="addSelected(item)")
        div {{ item.label }}
</template> -->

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
          @click="toggleActive(section)"
        )
          div.w-100 {{ section.name }}
          div(v-if="section.children")
            md-icon(v-if="activeOptions.includes(section.name)")
              svg(xmlns="http://www.w3.org/2000/svg" height="8px" viewBox="0 -960 960 960" width="12px" fill="currentColor")
                path(d="M480-525 291-336l-51-51 240-240 240 240-51 51-189-189Z")
            md-icon(v-else)
              svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="8px" fill="currentColor")
                path(d="M480-333 240-573l51-51 189 189 189-189 51 51-240 240Z")
      template(v-if="activeOptions.includes(section.name)")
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
      active: null,
      isOpenSubMenu: false,
      activeOptions: []
    }
  },
  mounted() {
    this.autoOpenActiveSection()
  },
  watch: {
    $route: 'autoOpenActiveSection'
  },
  computed: {
    activeTabHref() {
      const pageName = this.getRouteBaseName()
      return pageName
    }
  },
  methods: {
    autoOpenActiveSection() {
      // Только добавляем нужный пункт, если его еще нет в открытых
      const activeParent = this.sections.find((item) =>
        item.children?.some((child) => child.href === this.activeTabHref)
      )
      if (activeParent && !this.activeOptions.includes(activeParent.name)) {
        this.activeOptions.push(activeParent.name)
      }
    },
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
      if (!section.children) return

      let index = this.activeOptions.findIndex((option) => option === section.name)

      if (index === -1) {
        this.activeOptions.push(section.name)
      } else {
        this.activeOptions.splice(index, 1)
      }
    }
  }
}
</script>
