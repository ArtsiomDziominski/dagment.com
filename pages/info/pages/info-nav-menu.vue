<template lang="pug">
.terms-menu-wrapper
  .terms-menu-container
    .flex.a-start.terms-menu
      nav
        ul
          li.info On this page
          li.pages(
            v-for="(section, index) in sections" v-if="index >= 1"
            :key="section.href"
            :class="{ active: activeSection === section.href }"
            @click="scroll(section.href)"
          )
            a {{ section.name }}
          li(@click="scroll(sections[0].href)").top
            a
              .flex.gap-5
                md-icon.menu-icon
                  svg(xmlns="http://www.w3.org/2000/svg" height="12px" viewBox="0 -960 960 960" width="12px" fill="#7f7f7f")
                    path(d="M444-192v-438L243-429l-51-51 288-288 288 288-51 51-201-201v438h-72Z")
                .flex.a-center Back to top
</template>

<script>
export default {
  name: 'InfoNavMenu',
  props: {
    sections: Array
  },
  data() {
    return {
      activeSection: '',
      menuOffset: 100
    }
  },
  mounted() {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }

    window.scrollTo(0, 0)
    this.setActiveSection()
    window.addEventListener('scroll', this.setActiveSection)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.setActiveSection)
  },
  methods: {
    setActiveSection() {
      let closestSection = null
      let minDistance = Infinity

      this.sections.forEach((section) => {
        const el = document.querySelector(section.href)
        if (!el) return

        const rect = el.getBoundingClientRect()
        const distance = Math.abs(rect.top - this.menuOffset)

        if (rect.top <= this.menuOffset && distance < minDistance) {
          minDistance = distance
          closestSection = section.href
        }
      })

      if (closestSection) {
        this.activeSection = closestSection
      }
    },
    scroll(name) {
      const anchor = document.querySelector(name)
      // this.activeSection = name
      if (anchor) {
        const height = anchor.offsetTop
        window.scrollTo({
          top: height,
          behavior: 'smooth'
        })
      }
    }
  }
}
</script>
