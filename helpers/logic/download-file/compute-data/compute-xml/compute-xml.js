import forSearch from './for-search/for-search'
import forComparison from './for-comparison/for-comparison'

const configs = {
  '/companies/search/': forSearch,
  '/companies/comparison/': forComparison
}

export default ({ headersIds, entities, computedEntities }, { routeName }) => {
  const slicedEntities = computedEntities.map((a) => (a[0] === '#' ? a.slice(1) : a))
  const data = computeData(headersIds, entities, slicedEntities, routeName)
  return data
}
const computeData = (headersIds, entities, slicedEntities, routeName) => {
  const result = slicedEntities.map((slicedEntity, index) =>
    computeEntity(headersIds, slicedEntity, entities[index], routeName)
  )
  return `<?xml version="1.0" encoding="UTF-8"?><data><legal_entities>${result
    .join()
    .replaceAll('&', '&amp;')}</legal_entities></data>`
}
const computeEntity = (headersIds, slicedEntity, entity, routeName) => {
  const emptyHeadersIndexes = slicedEntity
    .map((a, index) => (a === '' ? index : null))
    .filter((a) => a !== null)
  const filledHeadersIds = headersIds.filter((a, index) => !emptyHeadersIndexes.includes(index))
  const headers = filledHeadersIds
  const values = Object.fromEntries(headersIds.map((a, index) => [a, slicedEntity[index]]))
  let result = ''

  for (const config of configs[routeName]) {
    const data = config(headers, values, entity)
    result += data
  }
  return `<legal_entity>${result}</legal_entity>`
}
