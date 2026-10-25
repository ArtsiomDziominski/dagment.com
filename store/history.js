export const state = () => ({
  browsing: {
    legal_entity: {
      statistics: 0
    },
    member: {
      statistics: 0
    }
  },
  search: {
    legal_entity: {
      statistics: 0
    },
    member: {
      statistics: 0
    }
  }
})

export const mutations = {
  setBrowsingStatistics(state, types) {
    for (const { subtype, statistics } of types) {
      state.browsing[subtype].statistics = statistics.matching_records
    }
  },
  setSearchStatistics(state, types) {
    for (const { type, statistics } of types) {
      state.search[type].statistics = statistics.matching_records
    }
  }
}

export const actions = {
  getFilters({ commit }) {
    return Promise.all([
      this.$api('getBrowsingHistoryFilters', {
        params: {
          arrays: 'types.subtypes',
          type: 'entity_profile',
          subtypes: this.$entities.dashboardTypes.join('|')
        }
      }).then((res) => commit('setBrowsingStatistics', res.data.types[0]?.subtypes || [])),
      this.$api('getSearchHistoryFilters', {
        params: {
          arrays: 'types',
          types: this.$entities.dashboardTypes.join('|')
        }
      }).then((res) => commit('setSearchStatistics', res.data.types))
    ]).catch(() => {})
  }
}
