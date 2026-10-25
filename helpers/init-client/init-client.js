export default (args) => {
  setCache(args)
  loadFilters(args)
  fillUnoFromLS(args)
  fillDefaultStatistics(args)
}

const setCache = ({ $store, $api }) => {
  $api('getLegalEntities', {
    params: {
      count: 100
      // 're_re_number_of_records[availability=is_any_of]:from': 1
    }
  })
    .then((res) => $store.commit('search/setCache', { type: 'legal_entity', data: res.data }))
    .catch(() => {})
}

const loadFilters = ({ $store }) => {
  $store.dispatch('search/getFilters', 'legal_entity').catch(() => {})
  // $store.dispatch('search/getLegalEntities').catch(() => {})
}

const fillUnoFromLS = ({ $cookie, $ls, $store }) => {
  const unoCookie = $cookie.get('uno')
  const unoLS = $ls.get('uno')

  if (!unoCookie && unoLS) $ls.set('uno', {})
  if (!unoLS) return $ls.set('uno', {})

  for (const prop in unoLS) {
    $store.commit(`uno/Set${prop}`, unoLS[prop])
  }
}

const fillDefaultStatistics = ({ $store }) =>
  $store.dispatch('statistics/getDefault', { entityType: 'legal_entity' }).catch(() => {})
