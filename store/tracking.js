export const state = () => ({
  existing: {
    legal_entity: {
      items: [],
      statistics: 0
    },
    member: {
      items: [],
      statistics: 0
    }
  },
  new: {
    legal_entity: {
      items: [],
      statistics: 0
    },
    member: {
      items: [],
      statistics: 0
    }
  },
  currentItem: null
})

export const mutations = {
  SET_EXISTING(state, payload) {
    state.existing[payload.type].items = payload.items
  },
  SET_EXISTING_STATISTICS(state, payload) {
    payload.forEach((item) => {
      state.existing[item.type].statistics = item.statistics.matching_records
    })
  },
  SET_NEW_STATISTICS(state, payload) {
    payload.forEach((item) => {
      state.new[item.type].statistics = item.statistics.matching_records
    })
  },
  SET_NEW(state, payload) {
    state.new[payload.type].items = payload.items
  },
  SET_CURRENT(state, payload) {
    state.currentItem = payload
  }
}

export const actions = {
  getExistingTrackings({ commit }, payload) {
    return this.$api('getExistingTrackings', payload).then(({ data }) =>
      commit('SET_EXISTING', {
        type: payload.params.type,
        items: data
      })
    )
  },
  getExistingTrackingsFilters({ commit }, payload) {
    return this.$api('getExistingTrackingsFilters', {
      params: {
        status: 'active,inactive'
      }
    }).then((res) => {
      commit('SET_EXISTING_STATISTICS', res.data.types)
    })
  },
  getNewTrackingsFilters({ commit }, payload) {
    return this.$api('getNewTrackingsFilters', {
      params: {
        status: 'active,inactive'
      }
    }).then((res) => {
      commit('SET_NEW_STATISTICS', res.data.types)
    })
  },
  getOneExistingTracking({ commit }, params) {
    return this.$api('getOneExistingTracking', params).then((res) => res.data)
  },
  getNewTracks({ commit }, payload) {
    return this.$api('getNewTrackings', payload).then((res) => {
      if (!res.data) return []

      commit('SET_NEW', { type: payload.params.type, items: res.data })
      return res.data
    })
  },
  getOneNewTrack({ commit }, payload) {
    return this.$api('getOneNewTrack', payload).then((res) => {
      commit('SET_CURRENT', res.data)
    })
  }
}
