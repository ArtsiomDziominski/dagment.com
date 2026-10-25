<template lang="pug">
.map-component(ref="map" @mouseover.passive="mouseOver" @click="mapClick")
</template>

<script>
export default {
  name: 'Map',
  props: {
    activeCode: String,
    items: Array
  },
  watch: {
    activeCode() {
      const paths = Array.from(this.$refs.map.querySelectorAll('path'))
      for (const path of paths) {
        path.style.fill = ''
      }
      if (this.activeCode) {
        const activeColor = '#fae042'
        const found = paths.find((path) => path.dataset.code === this.activeCode)
        if (found) {
          found.style.fill = activeColor
        }
      }
    },
    items() {
      this.fillMap()
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.$axios
        .get(`${this.$siteConfig.URL}/map.svg`)
        .then((res) => {
          const map = this.$refs.map
          map.innerHTML = res.data
          this.fillMap()
        })
        .catch(() => {})
    },
    fillMap() {
      const paths = Array.from(this.$refs.map.querySelectorAll('path'))
      const icons = this.items.map((a) => a.countryCode).filter((a) => a)

      for (const path of paths) {
        path.classList.remove('filled')

        if (icons.includes(path.dataset.code)) {
          const { name, id } = this.items.find((a) => a.countryCode === path.dataset.code)
          path.classList.add('filled')
          path.dataset.name = name
          path.dataset.id = id
          path.innerHTML = `<title>${name}</title>`
        }
      }
    },
    mapClick({ target }) {
      if (target.classList.contains('filled')) {
        const find = this.items.find((e) => String(e.id) === String(target.dataset.id))
        if (find) {
          this.$emit('navigate', find)
        }
      }
    },
    mouseOver({ target }) {
      if (target.tagName === 'path' && target.classList.contains('filled')) {
        this.$emit('hover', target.dataset.code)
      } else {
        this.$emit('hover', '')
      }
    }
  }
}
</script>
