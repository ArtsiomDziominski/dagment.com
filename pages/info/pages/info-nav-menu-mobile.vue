<template lang="pug">
.terms-menu-mobile-wrapper
  .terms-menu-mobile-container
    .flex.a-start.terms-menu-mobile
      nav
        ul
          li.info On this page
          li.pages(
            v-for="(section, index) in sections" v-if="index >= 1"
            :key="section.href"
            @click="scroll(section.href)"
          )
            a {{ section.name }}
  .top-button(v-if="showTopButton")
    md-filled-tonal-icon-button(@click="scroll(sections[0].href)")
      md-icon
        svg(xmlns="http://www.w3.org/2000/svg" height="35px" viewBox="0 -960 960 960" width="35px" fill="currentColor")
          path(d="M160-760v-80h640v80H160Zm280 640v-408L336-424l-56-56 200-200 200 200-56 56-104-104v408h-80Z")
</template>

<script>
export default {
  name: 'InfoNavMenuMobile',
  props: {
    sections: Array
  },
  data() {
    return {
      currentSectionIndex: 0
    }
  },
  computed: {
    showTopButton() {
      return this.currentSectionIndex > 1
    }
  },
  mounted() {
    this.initScrollObserver()
  },
  methods: {
    initScrollObserver() {
      const options = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`
            this.currentSectionIndex = this.sections.findIndex((sec) => sec.href === id)
          }
        })
      }, options)

      this.sections.forEach((section) => {
        const el = document.querySelector(section.href)
        if (el) observer.observe(el)
      })
    },

    scroll(name) {
      const anchor = document.querySelector(name)
      if (anchor) {
        const height = anchor.offsetTop
        window.scrollTo({
          top: height,
          behavior: 'smooth'
        })
      }
      // setTimeout(() => {
      //   this.currentSectionIndex = 0
      // }, 500)
    }
  }
}
</script>

<style scoped>
md-filled-tonal-icon-button {
  --md-filled-tonal-icon-button-container-color: #cfe5f8;
  width: 58px;
  height: 58px;
}
</style>
