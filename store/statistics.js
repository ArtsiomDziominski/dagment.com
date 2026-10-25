export const state = () => ({
  defaultValues: {
    accounting: '132,410,173',
    facility: '132,410,173',
    transaction: '132,410,173',
    permit: '132,410,173',
    violation: '132,410,173',
    inspection: '132,410,173',
    mergers_and_acquisitions: '132,410,173',
    legal_entity: '132,410,173',
    member: '113,711,848',
    real_estate: '1,799,564'
  },
  routes: {}
})

export const mutations = {
  setDefault(state, { entityType, statistics }) {
    state.defaultValues[entityType] = statistics
  },
  setStatistics(state, { routeName, key, statistics = null }) {
    if (key) {
      if (!Object.hasOwn(state.routes, routeName)) state.routes[routeName] = {}
      state.routes[routeName][key] = statistics
    } else state.routes[routeName] = statistics

    if (statistics !== null && routeName === '/companies/search/') {
      this.$cookie.set('legal_entity_default_statistics', statistics)
    }
  }
}

export const actions = {
  request(ctx, { entityType, params = {} }) {
    const config = {
      accounting: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      facility: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      transaction: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      permit: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      violation: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      inspection: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      mergers_and_acquisitions: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      legal_entity: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      member: ['getLegalEntitiesStatistics', 'le_legal_entities'],
      real_estate: ['getLegalEntitiesStatistics', 'le_legal_entities']
    }
    const [endpoint, statisticKey] = config[entityType]
    return this.$api(endpoint, {
      params: { ...params, statistics: statisticKey }
    })
      .then(({ data }) => {
        let output = null
        if (data?.[statisticKey]?.matching_records)
          output = this.$util.formatString(data?.[statisticKey]?.matching_records)
        return output
      })
      .catch(() => {})
  },
  getDefault({ commit, dispatch }, { entityType }) {
    // // TODO: TEMPORARY FIX
    commit('setDefault', { entityType, statistics: '132,410,173' })
    return
    // END OF TEMPORARY FIX
    return dispatch('request', { entityType }).then((statistics) =>
      commit('setDefault', { entityType, statistics })
    )
  },
  getStatistics({ state, commit, dispatch }, { entityType, routeName, key = '', params = {} }) {
    // // TODO: TEMPORARY FIX
    commit('setStatistics', { entityType, routeName, key, statistics: '132,410,173' })
    return
    // END OF TEMPORARY FIX
    if (key && state.routes[routeName]?.[key]) return
    else if (!key && state.routes[routeName]) return

    return dispatch('request', { entityType, params }).then((statistics) =>
      commit('setStatistics', { routeName, key, statistics })
    )
  }
}
