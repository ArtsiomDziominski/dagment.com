import forSearch from './for-search/for-search'
import forComparison from './for-comparison/for-comparison'

const configs = {
  '/companies/search/': forSearch,
  '/companies/comparison/': forComparison
}

export default ({ headersIds, entities, computedEntities }, { routeName }) => {
  const slicedEntities = computedEntities.map((a) => (a[0] === '#' ? a.slice(1) : a))
  const data = computeEntities(headersIds, entities, slicedEntities, routeName)
  return JSON.stringify({ data })
}
const computeEntities = (headersIds, entities, slicedEntities, routeName) => {
  return slicedEntities.map((slicedEntity, index) =>
    computeEntity(headersIds, slicedEntity, entities[index], routeName)
  )
}
const computeEntity = (headersIds, slicedEntity, entity, routeName) => {
  const emptyHeadersIndexes = slicedEntity
    .map((a, index) => (a === '' ? index : null))
    .filter((a) => a !== null)
  const filledHeadersIds = headersIds.filter((a, index) => !emptyHeadersIndexes.includes(index))
  const headers = filledHeadersIds
  const values = Object.fromEntries(headersIds.map((a, index) => [a, slicedEntity[index]]))
  let result = {}

  for (const config of configs[routeName]) {
    const data = config(headers, values, entity)
    result = { ...result, ...data }
  }

  return { legal_entities: result }
}
