import getStatisticsCount from '@/helpers/logic/statistics/get-statistics-count'

export default (ctx) => (string) => {
  const { $entity, getRouteBaseName, params, store } = ctx
  const routeName = getRouteBaseName()
  const entityType = $entity().type
  // prettier-ignore
  const { count, DEFAULT_COUNT } = getStatisticsCount({ routeName, entityType, params, $store: store })
  // prettier-ignore
  const {
    jurisdiction, industry,
    size, kind, days, employeesNumber,
    addressType, category, indicator,
    landUse, propertyUse, type, position, contactType
  } = store.state.search.options
  const matches = {
    '{count}': count,
    '{default_count}': DEFAULT_COUNT,
    '{location_': jurisdiction,
    '{jurisdiction_': jurisdiction,
    '{industry_': industry,
    '{size_': size,
    '{kind_': kind,
    '{days_': days,
    '{address_type_': addressType,
    '{employees_number_': employeesNumber,
    '{category_': category,
    '{indicator_': indicator,
    '{land_use_': landUse,
    '{property_use_': propertyUse,
    '{type_': type,
    '{position_': position,
    '{contact_type_': contactType
  }
  const matchesVariants = ['name', 'uri', 'id']
  const countMatches = ['{count}', '{default_count}']
  let result = string

  for (const variant of matchesVariants) {
    for (const matchKey in matches) {
      const matchVariant = countMatches.includes(matchKey) ? matchKey : `${matchKey}${variant}}`
      if (string.includes(matchVariant)) {
        const match = matches[matchKey]

        if (!match) continue

        const replacer = countMatches.includes(matchKey) ? match : match[variant]
        result = result.replaceAll(matchVariant, replacer)
      }
    }
  }

  return result
}
