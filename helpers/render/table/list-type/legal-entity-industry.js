export default {
  default: {
    type: 'computed',
    compute: ({ item, header }) => {
      if (header === item.industry_level) {
        return {
          type: 'link',
          href: `/companies/industries/${item.uri}/${item.id}/`,
          value: item.name,
          target: '_self'
        }
      }

      if (item.childs && item.childs[0]) {
        return findChild(item.childs[0], header)
      }

      return { value: '' }
    }
  }
}

const findChild = (item, header) => {
  if (item.industry_level === header) {
    return {
      type: 'link',
      href: `/companies/industries/${item.uri}/${item.id}/`,
      value: item.name,
      target: '_self'
    }
  } else if (item.childs && item.childs[0]) {
    return findChild(item.childs[0], header)
  }
  return { value: '' }
}
