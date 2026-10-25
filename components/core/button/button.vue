<script>
import computeClasses from './compute-classes.js'
import vIcon from '@/components/core/icon.vue'

export default {
  name: 'Button',
  functional: true,
  props: {
    to: String,
    href: String,
    icon: String,
    size: String,
    theme: {
      type: String,
      default: 'default'
    },
    rel: String,
    stretch: Boolean,
    outline: Boolean,
    disabled: Boolean
  },
  render(createElement, { data, props, slots }) {
    const { to, href, rel, icon, disabled } = props
    const componentSlots = slots()
    const children = [componentSlots.default]
    const options = {
      ...data,
      class: `${computeClasses(props)}`
    }
    let tag = 'button'

    if (to && !disabled) {
      tag = 'nuxt-link'
      options.attrs.to = to
    } else if (href && !disabled) {
      tag = 'a'
      options.attrs.href = href
    }
    if (rel) {
      options.attrs.rel = rel
    }

    if (icon) {
      children.unshift(
        createElement(vIcon, {
          props: {
            name: icon,
            size: '16'
          }
        })
      )
    }
    if (options?.on?.click) {
      const click = options.on.click
      options.on.click = (e) => {
        if (disabled) return
        click()
      }
    }

    return createElement(tag, options, children)
  }
}
</script>
