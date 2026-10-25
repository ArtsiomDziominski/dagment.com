import mockFilters from '@/helpers/data/mock/mock-filters'

export const state = () => ({
  options: {},
  parameters: {},
  resFilters: {
    legal_entity: null,
    member: null,
    real_estate: null,
    share: null
  },
  cache: {
    legal_entity: null
  }
})

export const mutations = {
  setOptions(state, payload) {
    state.options = payload
  },
  setParameters(state, payload) {
    state.parameters = payload
  },
  setCache(state, { type, data }) {
    state.cache[type] = data
  },
  setResFilters(state, { entityType, filters }) {
    const resFilters = state.resFilters[entityType]
    if (!resFilters) state.resFilters[entityType] = filters
  }
}

const isDefaultCompanySearchRequest = (routeName, params) => {
  if (routeName !== '/companies/search/') return false
  const keys = Object.keys(params)

  if (keys.length === 1) {
    if (!Object.hasOwn(params, 'page')) return false
    if (Number(params.page) !== 1) return false
  } else if (keys.length > 1) return false

  return true
}

export const actions = {
  getFilters({ state, commit }, entityType) {
    // TODO: TEMPORARY SOLUTION
    commit('setResFilters', { filters: mockFilters, entityType })
    return mockFilters
    // const endpoints = {
    //   legal_entity: 'getLegalEntitiesFilters'
    // }
    // const endpoint = endpoints[entityType]
    // const stateFilters = state.resFilters[entityType]

    // if (stateFilters) return stateFilters

    // const filtersParam = [
    //   // 'le_legal_entities'
    //   // 'le_accounting',
    //   // 'le_bank_accounts',
    //   // 'le_shares',
    //   // 'le_contacts'
    //   // 'le_members',
    //   // 'le_identifiers',
    //   // 'ac_aircrafts',
    //   // 'am_road_transport'
    // ]

    // return this.$api(endpoint, {
    //   params: {
    //     filters: filtersParam.join(',')
    //   }
    // }).then(({ data }) => {
    //   commit('setResFilters', { filters: data, entityType })
    //   return data
    // })
  },
  getAccounting({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_legal_entities'
    return this.$api('getAccounting', {
      params
    }).then((res) => res.data)
  },
  getFacilities({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_legal_entities'
    return this.$api('getFacilities', {
      params
    }).then((res) => res.data)
  },
  getTransactions({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_legal_entities'
    return this.$api('getTransactions', {
      params
    }).then((res) => res.data)
  },
  getPermits({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_legal_entities'
    return this.$api('getPermits', {
      params
    }).then((res) => res.data)
  },
  getViolations({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays =
      'le_legal_entities|le_iv_inspections_and_violations_types[availability=is_any_of]=violation'
    return this.$api('getInspectionsViolations', {
      params
    }).then((res) => res.data)
  },
  getInspections({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays =
      'le_legal_entities|le_iv_inspections_and_violations_types[availability=is_any_of]=inspection'
    return this.$api('getInspectionsViolations', {
      params
    }).then((res) => res.data)
  },
  getMergersAndAcquisitions({ state }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_legal_entities'
    return this.$api('getMergersAndAcquisitions', {
      params
    }).then((res) => res.data)
  },
  getLegalEntities({ state, commit }, payload = {}) {
    const routeName = this.getRouteBaseName()
    const { params = {} } = payload
    const isDefault = isDefaultCompanySearchRequest(routeName, params)
    const cache = state.cache.legal_entity
    const arrays = [
      'le_legal_entities',
      'le_identifiers',
      'le_industries',
      // 'le_members',
      'le_contacts'
    ]

    params.arrays = arrays.join('|')

    const keys = Object.keys(params).filter((a) => !['page', 'arrays', 'count'].includes(a))
    if (keys.length === 0) {
      // params['re_re_number_of_records[availability=is_any_of]:from'] = 1
    }
    // else if (keys.length > 1) {
    //   delete params['re_re_number_of_records[availability=is_any_of]:from']
    // }

    if (isDefault && cache) return cache.slice(0, 50)

    // const encodedParams = this.$util.encodeParams({ ...params })
    return this.$api('getLegalEntities', {
      params
    }).then((res) => res.data)
  },
  getMembers({ commit }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_members|le_mb_contacts|le_legal_entities'
    return this.$api('getMembers', { params }).then((res) => {
      // commit('setResFilters', res.filters)
      return res.data
    })
  },
  getRealEstate({ commit }, payload = {}) {
    const { params = {} } = payload
    params.arrays = 'le_legal_entities|re_real_estate'

    const keys = Object.keys(params).filter((a) => !['page', 'arrays', 'count'].includes(a))
    if (keys.length === 0) {
      params['re_re_real_estate_registry_locations[availability=is_any_of]'] = 1286
    }
    // else if (keys.length > 1) {
    //   delete params['re_re_real_estate_registry_locations[availability=is_any_of]']
    // }

    return this.$api('getRealEstate', { params }).then((res) => {
      // commit('setResFilters', res.filters)
      return res.data
    })
  },
  getShares({ commit }, payload = {}) {
    return this.$api('getShares', payload).then((res) => {
      commit('setResFilters', res.filters)
      return res.data
    })
  }
}
