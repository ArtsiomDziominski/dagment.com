import entities from '@/entities'

export default (item, type) => {
  const link = computeLink(item, type)
  window.open(link, '_blank')
}

const computeLink = (item, type) => {
  const funcs = {
    'legal-entity-list-type-size': () => `/companies/sizes/${item.uri}/${item.id}/`,
    'legal-entity-list-type-feature': () => `/companies/features/${item.uri}/`,
    'legal-entity-list-type-jurisdiction': () => `/companies/jurisdictions/${item.uri}/${item.id}/`,
    'legal-entity-list-type-newly-registered': () =>
      `/companies/newly-registered/jurisdictions/${item.uri}/${item.id}/`
  }
  const func = funcs[type]

  if (func) return func()
  if (['legal_entity', 'member'].includes(type)) return entities[type].profileHref(item)
  return '/'
}
