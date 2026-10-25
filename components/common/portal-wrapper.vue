<template lang="pug">
client-only.portal-wrapper-component
  Portal(:disabled="disabled" :to="to")
    .absolute(:style="[position, { minWidth: minWidth }]")
      slot
</template>

<script>
export default {
  name: 'PortalWrapper',
  props: {
    to: {
      type: String,
      default: 'portal'
    },
    anchor: {
      type: String,
      required: true
    },
    side: {
      type: String,
      default: 'left'
    },
    disabled: {
      type: Boolean,
      default: true,
      required: true
    }
  },
  data() {
    return {
      pos: {
        x: 0,
        y: 0
      },
      minWidth: 0
    }
  },
  computed: {
    position() {
      const output = { left: this.pos.x + 'px', top: this.pos.y + 'px' }
      if (this.side === 'right') output.transform = 'translateX(-100%)'
      return output
    }
  },
  watch: {
    disabled(val) {
      if (val)
        this.pos = {
          x: 0,
          y: 0
        }
      else this.toggle()
    }
  },
  methods: {
    toggle() {
      const anchorNode = document.querySelector(this.anchor)
      if (!anchorNode) return
      const { left, top, height, width } = anchorNode.getBoundingClientRect()
      const x = this.side === 'left' ? left + window.scrollX : left + width + window.scrollX

      this.pos = {
        x,
        y: top + window.scrollY + height + 5
      }
    }
  }
}
</script>
