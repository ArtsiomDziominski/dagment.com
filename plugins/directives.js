import Vue from 'vue'

Vue.directive('outside', {
  // When the bound element is inserted into the DOM...
  bind: (el, binding) => {
    if (typeof binding.value !== 'function') return

    const bubble = binding.modifiers.bubble
    const handler = (e) => {
      if (bubble || (!el.contains(e.target) && el !== e.target)) {
        binding.value(e)
      }
    }

    el.__vueOutside__ = handler
    document.addEventListener('click', handler)
  },
  unbind: (el) => {
    document.removeEventListener('click', el.__vueOutside__)
    el.__vueOutside__ = null
  }
})

Vue.directive('tooltip', {
  bind: (el, binding) => {
    if (!binding.value || binding.value === '' || binding.value === null || binding.value === undefined) return
    el.__value__ = binding.value

    const clearBodyFromTooltips = () => {
      Array.from(document.body.querySelectorAll('.tooltip-inner-content')).forEach((e) => {
        if (e.parentElement.tagName === 'BODY') document.body.removeChild(e)
      })
    }

    const getCoords = (elem) => {
      const { top, left } = elem.getBoundingClientRect()

      return {
        top: top + scrollY,
        left: left + scrollX
      }
    }

    const createTooltip = (evt) => {
      clearBodyFromTooltips()

      const target = evt.target
      const elCoords = getCoords(target)

      const node = document.createElement('div')
      node.classList.add('tooltip-inner-content')
      node.style.zIndex = '100000'
      node.innerHTML = el.__value__
      document.body.appendChild(node)
      node.style.left =
        elCoords.left - node.offsetWidth / 2 + (el.offsetWidth || el.getBBox().width) / 2 + 'px'
      node.style.top = elCoords.top - node.offsetHeight - 10 + 'px'
      node.style.opacity = '1'

      if (binding.value.transform) node.style.transform = binding.value.transform
      if (binding.value.whiteSpace) node.style.whiteSpace = binding.value.whiteSpace
    }

    el.__createTooltip = createTooltip
    el.__clearBodyFromTooltips__ = clearBodyFromTooltips

    el.addEventListener('mouseenter', createTooltip)
    el.addEventListener('mouseleave', clearBodyFromTooltips)
  },
  update: (el, binding) => {
    if (!binding.value || binding.value === '' || binding.value === null || binding.value === undefined) {
      // Remove existing tooltip if value becomes empty
      if (el.__clearBodyFromTooltips__) {
        el.__clearBodyFromTooltips__()
      }
      return
    }
    el.__value__ = binding.value
  },
  unbind: (el) => {
    el.removeEventListener('click', el.__createTooltip)
    el.removeEventListener('click', el.__clearBodyFromTooltips__)
    if (el?.__clearBodyFromTooltips__) el.__clearBodyFromTooltips__()
    el.__createTooltip = null
    el.__clearBodyFromTooltips__ = null
  }
})
