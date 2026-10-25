import getStatisticsKey from '@/helpers/logic/statistics/get-statistics-key'

// prettier-ignore
const configs = {
  '/companies/history/browsing/': (storeState) => storeState.history.browsing.legal_entity.statistics,
  '/companies/lists/{list_number}/': (storeState) => storeState.watchlists.items.legal_entity.statistics,
  '/companies/monitoring/updates/': (storeState) => storeState.tracking.existing.legal_entity.statistics,
  '/info/': (storeState) => storeState.helpimi.topics.length,
  '/info/pages/:uri/': (storeState) => storeState.helpimi.topics.length,
}

export default ({ routeName, entityType, params, $store }) => {
  const statisticKey = getStatisticsKey(params)
  const statisticsStore = $store.state.statistics
  const DEFAULT_COUNT = statisticsStore.defaultValues[entityType]
  const config = configs[routeName]
  const routeStatistic = statisticsStore.routes[routeName]
  let count = DEFAULT_COUNT

  // TODO TEMP fix for details
  if (!routeName?.includes('/search/'))
    return { count: statisticsStore.defaultValues.legal_entity, $store, DEFAULT_COUNT }

  if (config) count = config($store.state)
  else if (statisticKey && routeStatistic[statisticKey]) count = routeStatistic[statisticKey]
  else if (routeStatistic) count = routeStatistic

  return { count, DEFAULT_COUNT }
}
