export const state = () => ({
  legal_entity: {},
  member: {}
})

export const getters = {
  legal_entity(state) {
    return state.legal_entity || {}
  },
  member(state) {
    return state.member || {}
  }
}

export const mutations = {
  SET_FILTER(state, payload = {}) {
    const { id, value, entityType } = payload

    // Ensure entityType exists
    if (!state[entityType]) {
      state[entityType] = {}
    }

    if (state[entityType][id] && Array.isArray(state[entityType][id])) {
      const index = state[entityType][id].findIndex(
        (item) => item.availability === value.availability
      )
      if (index !== -1) {
        // Use Vue.set for reactivity in Vue 2
        state[entityType][id].splice(index, 1, { ...state[entityType][id][index], ...value })
      } else {
        state[entityType][id].push(value)
      }
    } else {
      state[entityType][id] = [value]
    }

    // Force reactivity update - use Vue.set for better performance
    this._vm.$set(state, entityType, { ...state[entityType] })
  },
  CLEAR_FILTER_ITEM(state, payload = {}) {
    const { entityType, id, availability } = payload

    if (state[entityType] && state[entityType][id]) {
      state[entityType][id] = state[entityType][id].filter(item => item?.availability !== availability)
      if (!state[entityType][id].length) {
        delete state[entityType][id]
      }
      // Force reactivity update - use Vue.set for better performance
      this._vm.$set(state, entityType, { ...state[entityType] })
    }
  },
  CLEAR_FILTERS(state, payload = {}) {
    const { entityType } = payload
    if (entityType && state?.[entityType]) {
      state[entityType] = {}
    }
  }
}

export const actions = {
  getFilters({ commit }) {}
}
