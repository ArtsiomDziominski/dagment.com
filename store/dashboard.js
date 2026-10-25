export const state = () => ({
  // TODO: subscirptions is legacy
  subscriptions: [],
  products: [],
  subscription: null,
  purchases: [],
  balance: {},
  contacts: []
})

export const getters = {
  isProfilePurchased: (state) => (profileId) => {
    return state.purchases?.some((a) => a.object_id === profileId) || false
  },
  hasSubscription(state) {
    if (!state.subscription) return false
    return state.subscription.statu === 'active'
  }
}

export const mutations = {
  SET_SUBSCRIPTIONS(state, payload) {
    state.subscriptions = payload
  },
  setProducts(state, payload) {
    state.products = payload
  },
  setSubscription(state, payload) {
    state.subscription = payload
  },
  setPurchases(state, payload) {
    state.purchases = payload
  },
  SET_BALANCE(state, payload) {
    state.balance = payload
  },
  SET_CONTACTS(state, payload) {
    state.contacts = payload
  }
}

export const actions = {
  getContacts({ commit }, params) {
    return this.$api('getContacts', params).then((res) => {
      commit('SET_CONTACTS', res.data)
    })
  },
  getProducts({ commit }, params) {
    return this.$api('getProducts').then((res) => {
      commit('setProducts', res.data)
      return res.data
    })
  },
  getSubscriptions({ state, commit }, params) {
    // if (state.subscriptions?.length) {
    //   return state.subscriptions || []
    // }
    return this.$api('getSubscriptions', params).then(({ data }) => {
      commit('SET_SUBSCRIPTIONS', data)
      return data
    })
  },
  getPurchases({ state, commit }, params) {
    return this.$api('getPurchases').then((res) => {
      commit('setPurchases', res.data)
      return res.data
    })
  },
  getSubscription({ state, commit }, params) {
    return this.$api('getSubscriptions').then((res) => {
      commit('setSubscription', res.data)
      return res.data
    })
  },
  getBalance({ commit }, params) {
    return this.$api('getBalance', params).then((res) => {
      commit('SET_BALANCE', res.data)
    })
    // return this.$api('getUserBalance', params).then((res) => {
    //   commit('SET_BALANCE', res.data)
    // })
  }
}
