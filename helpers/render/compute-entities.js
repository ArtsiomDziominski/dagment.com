import getEntityValue from './get-entity-value'
import getTableHeadersConfig from '@/helpers/data/get-table-headers-configs'

export default (entityType, { items, headers }, routeName) => {
  const headersConfig = getTableHeadersConfig(routeName)
  const output = items.map((item) =>
    computeItem(entityType, { item, headers, headersConfig, routeName })
  )
  return output
}

const computeItem = (entityType, { item, headers, headersConfig, routeName }) => {
  return headers.map((header) => {
    const value = getEntityValue(entityType, item, header.id)
    if (value === null) return null

    const result = { value }
    const config = headersConfig?.[header.name]

    if (config) {
      const { href, classes, style, target, short } = config

      if (href) result.href = getHref(item, header.name, routeName, entityType)
      if (classes) result.classes = classes
      if (style) result.style = style
      if (target) result.target = target
      if (short) result.short = short
    }

    return result
  })
}

// const getValueFromConditions = (item, value, [first, second]) => {
//   const found = getCondition(item, first.split('='))
//   if (found === null) return null
//   return null
// }
// const getCondition = (item, [path, equal]) => {
//   const keys = path.split('.')
//   const lastIndex = keys.length - 1
//   let result = item

//   for (const [index, key] of keys.entries()) {
//     if (result !== null) {
//       if (lastIndex === index) {
//         const found = result.find((a) => a[key] === equal)
//         return found || null
//       }
//       if (Array.isArray(result)) {
//         const found = result.find((a) => a[key])
//         result = found?.[key] || null
//       } else {
//         result = result[key] || null
//       }
//     }
//   }

//   return null
// }

const getHref = (item, headerName, routeName, entityType) => {
  // prettier-ignore
  if (headerName === 'Company legal name') {
    if (entityType === 'member') return item.legal_entities ? `/companies/details/${item.legal_entities.uri}` : ''
    return item.legal_entities[0] ? `/companies/details/${item.legal_entities[0].uri}` : '' // For accounting, real-estate header
  }
  else if (headerName === 'Legal name') return `/companies/details/${item.legal_entities.uri}`
  else if (headerName === 'Primary industry') return item.legal_entities.primaryIndustry?.href || ''
  else if (headerName === 'Size') return item.legal_entities.sizeHref || ''
  else if (routeName === '/dashboard/support/') return `/dashboard/support/topics/${item.number}/`
  else if (routeName === '/companies/lists/') return `/companies/lists/${item.number}/`
  else if (routeName === '/companies/history/search/') return `/companies/search/?q=${item.query}`
  else if (routeName === '/companies/monitoring/new/') return `/companies/monitoring/new/edit/${item.id}/`
}
