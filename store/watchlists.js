export const state = () => ({
  items: {
    legal_entity: {
      items: [],
      statistics: null
    },
    member: {
      items: [],
      statistics: null
    }
  },
  objects: []
})

export const mutations = {
  SET_ITEMS(state, { type, items }) {
    state.items[type].items = items
  },
  SET_STATISTICS(state, payload) {
    for (const item of payload) {
      state.items[item.type].statistics = item.statistics.matching_records
    }
  },
  SET_OBJECTS(state, payload) {
    state.objects = payload
  }
}

export const actions = {
  getWatchlists({ commit }, params) {
    const entityType = this.$entity()?.type
    return this.$api('getWatchlists', params).then(({ data }) => {
      commit('SET_ITEMS', { items: data || [], type: entityType })
      return data
    })
  },
  getWatchlistsFilters({ commit }, params) {
    return this.$api('getWatchlistsFilters', {
      params: {
        status: 'active'
      }
    }).then((res) => {
      commit('SET_STATISTICS', res.data.types)
    })
  },
  getObjects({ commit }, payload = {}) {
    return this.$api('getWatchlistObjects', payload).then((res) => {
      commit('SET_OBJECTS', res.data)
      return res.data
    })
  }
}
