import storeUtil from '@/helpers/logic/util/store'
import countries from '@/helpers/data/static/countries'

const endpoints = [
  'Industries',
  'Currencies',
  'Languages',
  'LegalEntitiesStatuses',
  'LegalEntitiesTypes',
  'LegalEntitiesSizes',
  'LegalEntitiesEmployees'
]

export const state = () => {
  return {
    storedEntities: [],
    Jurisdictions: [],
    Countries: [],
    Locations: [],
    Industries: [],
    Currencies: [],
    Languages: [],
    LegalEntitiesStatuses: [],
    LegalEntitiesTypes: [],
    LegalEntitiesSizes: [],
    LegalEntitiesEmployees: []
  }
}

const createMutations = () => {
  const mutations = {
    SET_STORED_ENTITIES: (state, data) => {
      const array = state.storedEntities.slice()
      if (!array.includes(data)) array.push(data)

      state.storedEntities = array
    },
    SET_JURISDICTIONS: (state, payload) => {
      state.Jurisdictions = payload
    },
    SetCountries: (state, payload) => {
      state.Countries = payload
    },
    SET_LOCATIONS: (state, data) => {
      state.Locations = data
    }
  }

  endpoints.forEach((item) => {
    mutations[`Set${item}`] = (state, payload) => {
      state[item] = payload
    }
  })

  return mutations
}

export const mutations = createMutations()

const createActions = () => {
  const actions = {
    getJurisdictions({ commit }, payload) {
      return this.$api('getLocations', {
        params: { arrays: 'translations|parent_locations', language_id: 41, ...payload.params }
      })
        .then((res) => {
          if (!res.data) return

          const locations = res.data.map((item) => {
            const [parentLocations] = item.parent_locations
            const result = {
              ...item,
              ...item.translations.filter((e) => String(e.language_id) === String(41))[0]
            }

            if (parentLocations) {
              result.parent_locations = parentLocations
              result.name = `${item.parent_locations.translations[0].name} – ${item.name}`
            }

            return result
          })

          locations.sort((a, b) => Number(a.id) - Number(b.id))

          commit('SET_JURISDICTIONS', locations)
        })
        .catch(() => {})
    },
    setCountries({ commit, state }) {
      if (state.storedEntities.includes('Countries')) return state.Countries
      commit('SET_STORED_ENTITIES', 'Countries')
      commit('SetCountries', countries)
      return countries
    },
    getLocations({ commit, state }, payload) {
      commit('SET_LOCATIONS', [])

      return this.$api('getLocations', {
        params: {
          ...payload.params,
          count: 499,
          arrays: 'translations|aliases'
        }
      })
        .then((res) => {
          if (!res.data && !res.data.length) return

          const array = storeUtil.setStoreNames(res.data)
          commit('SET_LOCATIONS', array)

          return array
        })
        .catch(() => {})
    }
  }

  endpoints.forEach((item) => {
    actions[`get${item}`] = function ({ commit, state }) {
      if (state.storedEntities.includes(item)) return state[item]

      return this.$api(`get${item}`, {
        params: {
          count: 499,
          arrays: 'translations|aliases'
        }
      })
        .then((res) => {
          if (!res.data && !res.data.length) return

          const array = storeUtil.setStoreNames(res.data)
          commit('SET_STORED_ENTITIES', item)
          commit(`Set${item}`, array)
          return array
        })
        .catch(() => {})
    }
  })

  return actions
}

export const actions = createActions()
