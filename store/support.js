export const state = () => ({
  token: null,
  topics: []
})

export const mutations = {
  SET_TOKEN(state, payload) {
    state.token = payload
  },
  setTopics(state, payload) {
    state.topics = payload
  }
}

export const actions = {
  getSupportToken({ state, commit, rootState }) {
    if (state.token) return
    return this.$api('getSupportToken')
      .then(({ data }) => commit('SET_TOKEN', data.token))
      .catch(() => {})
  },
  getTopics({ commit }) {
    return this.$api('getSupportTopics')
      .then((res) => {
        const topics = res.data
        topics.sort((a, b) => Number(a.number) - Number(b.number))
        commit('setTopics', topics)
        return topics
      })
      .catch(() => {})
  }
}
