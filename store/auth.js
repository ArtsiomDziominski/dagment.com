export const state = () => ({
  user: null,
  user_id: null, // TODO: Temporary solution for checking new payment system
  token: null
})

export const mutations = {
  SET_USER(state, user) {
    state.user = user
  },
  SET_USER_ID(state, userId) {
    // TODO: Temporary solution for checking new payment system
    state.user_id = userId
  },
  SET_TOKEN(state, token) {
    state.token = token
    this.$cookie.set('token', token, {
      maxAge: 60 * 60 * 24 * 30,
      path: '/'
    })
  },
  LOGOUT(state) {
    state.user = null
    state.token = null
    this.$cookie.remove('token')
    if (this.$router.currentRoute.path.includes('dashboard'))
      this.$router.push(this.localePath('/'))
  }
}

export const actions = {
  register({ commit, dispatch }, payload) {
    return this.$api('postUsers', payload).then(async (res) => {
      commit('SET_TOKEN', res.data.token)
      await dispatch('getUserData')
      this.$router.push(this.localePath('/dashboard/'))
    })
  },
  authentication({ commit, dispatch }, payload) {
    return this.$api('postAuthentication', payload).then(async (res) => {
      commit('SET_TOKEN', res.data.token)
      commit('SET_USER_ID', res.data.user_id)
      await dispatch('getUserData')

      const { query } = this.$router.currentRoute
      if (query.query) {
        this.$router.push(this.localePath(query.query))
      } else {
        this.$router.push(this.localePath('/dashboard/'))
      }
    })
  },
  getUserProfile({ commit, dispatch }, params) {
    return this.$api('getUserProfile', params)
      .then(async (res) => {
        await commit('SET_USER', res.data)
      })
      .catch(() => {
        dispatch('logout')
      })
  },
  async getUserData({ dispatch, commit }) {
    await dispatch('getUserProfile').catch(() => {})
    commit('support/SET_TOKEN', null, { root: true })
    await dispatch('support/getSupportToken', {}, { root: true }).catch(() => {})
    await dispatch('dashboard/getBalance', {}, { root: true }).catch(() => {})
    await dispatch('dashboard/getSubscription', {}, { root: true }).catch(() => {})
    await dispatch('dashboard/getPurchases', {}, { root: true }).catch(() => {})
    // await dispatch('dashboard/getSubscriptions', {}, { root: true }).catch(() => {})
  },
  async logout({ commit, dispatch }) {
    commit('support/SET_TOKEN', null, { root: true })
    commit('LOGOUT')
    await dispatch('support/getSupportToken', {}, { root: true }).catch(() => {})
  }
}
