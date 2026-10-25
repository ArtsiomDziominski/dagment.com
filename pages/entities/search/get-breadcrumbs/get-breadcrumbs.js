import companiesBreadcrumbs from './companies-breadcrumbs'
import contactsBreadcrumbs from './contacts-breadcrumbs'
import realEstate from './real-estate-breadcrumbs'
import connectionsBreadcrumbs from './connections-breadcrumbs'

const configs = {
  ...companiesBreadcrumbs,
  ...contactsBreadcrumbs,
  ...realEstate,
  ...connectionsBreadcrumbs
}

const computeItems = (routeName, $replaceMatch) => {
  const config = configs[routeName] || []
  const result = []
  for (const item of config) {
    if (Array.isArray(item)) {
      const [name, title, href] = item.map((a) => $replaceMatch(a))
      result.push({ name, title, href })
    } else {
      const computedItem = $replaceMatch(item)
      result.push(computedItem)
    }
  }

  return result
}

export default (routeName, entity, $replaceMatch) => {
  const items = computeItems(routeName, $replaceMatch)
  const baseUrls = {
    accounting: '/financial-statements/search/',
    facility: '/facilities/search/',
    transaction: '/transactions/search/',
    permit: '/permits/search/',
    inspection: '/inspections/search/',
    violation: '/violations/search/',
    mergers_and_acquisitions: '/mergers-and-acquisitions/search/',
    legal_entity: '/companies/search/',
    member: '/connections/search/',
    real_estate: '/real-estate/search/'
  }
  const baseUrl = baseUrls[entity.type]
  const firstItem = { name: entity.pluralize(), title: 'Search companies', href: baseUrl }
  let additionalItem

  if (entity.type === 'legal_entity' && routeName.includes('/contacts/search/')) {
    additionalItem = items.length
      ? { name: 'Contacts', title: 'Search contacts', href: '/contacts/search/' }
      : 'Contacts'
    return [firstItem, additionalItem, ...items]
  } else if (entity.type === 'member' && routeName.includes('/connections/search/')) {
    const firstItem = { name: 'Companies', title: 'Search companies', href: '/companies/search/' }
    additionalItem = items.length
      ? { name: 'Connections', title: 'Search company connections', href: '/connections/search/' }
      : 'Company connections search'
    return [firstItem, additionalItem, ...items]
  } else {
    return [firstItem, ...items]
  }

  // if (entity.type === 'legal_entity' && routeName.includes('/contacts/search/'))
  //   additionalItem = items.length ? { name: 'Contacts', href: '/contacts/search/' } : 'Contacts'
  // else additionalItem = items.length ? { name: 'Search', href: baseUrl } : 'Search'

  // return [firstItem, additionalItem, ...items]
}
