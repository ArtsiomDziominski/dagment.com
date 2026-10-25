import util from '@/helpers/logic/util/util'
export default (items, store) => {
  const types =
    store.state.search.resFilters.legal_entity.le_legal_entities.industry_indicator_types.map(
      (a) => ({
        name: a.name,
        id: a.type
      })
    )
  const indicators = []
  const dateTypes = []
  const indicatorsTypes = []

  for (const item of items) {
    if (item.industry_indicators) {
      for (const indicator of item.industry_indicators) {
        indicators.push(indicator.type_name)
        if (indicator.industry_indicator_data) {
          for (const indicatorData of indicator.industry_indicator_data) {
            indicatorsTypes.push(indicatorData.type_name)
          }
        }
      }
    }
  }
  for (const item of items) {
    if (item.industry_dates) {
      for (const date of item.industry_dates) {
        dateTypes.push(date.type_name)
      }
    }
  }
  const headers = [
    'Industry',
    ...util.unique(indicators),
    ...util.unique(dateTypes),
    ...util.unique(indicatorsTypes)
  ]
  return {
    name: 'Industries',
    headers,
    items,
    types: [...types, 'All'],
    counts: ['10', '50', 'All'],
    options: {
      indicators,
      indicatorsTypes,
      dateTypes
    }
  }
}
