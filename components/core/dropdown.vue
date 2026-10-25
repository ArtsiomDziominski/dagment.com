<template lang="pug">
.dropdown-component(v-outside="close")
  .activator(ref="activator" @click="toggle" :class="{ focus: isOpen }")
    slot(name="activator")
  .dropdown-content.flex.column(ref="content" v-show="isOpen" :class="{'scrollable': scrollable}")
    slot(name="list")
</template>

<script>
export default {
  name: 'DropdownComponent',
  data() {
    return {
      isOpen: false
    }
  },
  props: {
    scrollable: Boolean
  },
  watch: {
    $route() {
      this.isOpen = false
    },
    isOpen(val) {
      if (!val) {
        // this.removeDropdownFromBody()
      }
    }
  },
  beforeDestroy() {
    this.removeDropdownFromBody()
  },
  methods: {
    removeDropdownFromBody() {
      Array.from(document.body.querySelectorAll('.dropdown-content')).forEach((e) => {
        if (e.parentElement.tagName === 'BODY') {
          document.body.removeChild(e)
        }
      })
    },
    getCoords(elem) {
      const box = elem.getBoundingClientRect()

      return {
        top: box.top + pageYOffset,
        left: box.left + pageXOffset
      }
    },
    toggle(e) {
      this.removeDropdownFromBody()
      this.isOpen = !this.isOpen

      if (this.isOpen) {
        const content = this.$refs.content
        const activator = this.$refs.activator

        const activatortCoords = this.getCoords(activator)
        const windowWidth = document.documentElement.clientWidth

        const widthDiffRight = windowWidth - activatortCoords.left + 320
        const widthDiffLeft = windowWidth - activatortCoords.left - 320

        content.style.top = activatortCoords.top + activator.offsetHeight + 10 + 'px'

        if (widthDiffRight <= 0) {
          content.style.left = activatortCoords.left + activator.offsetWidth + 'px'
          content.style.transform = 'translateX(-100%)'
        } else if (widthDiffLeft >= 0) {
          content.style.left = activatortCoords.left + 'px'
        } else if (widthDiffRight > widthDiffLeft) {
          content.style.right = '10px'
        } else {
          content.style.left = '10px'
        }

        // append to body
        const node = content
        document.body.appendChild(node)
        this.currentNode = content
      }
    },
    close(e) {
      try {
        if (!e.target.closest('.dropdown-content')) {
          this.isOpen = false
        }
      } catch (e) {
        this.isOpen = false
      }
    }
  }
}
</script>
