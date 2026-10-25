export const state = () => ({
  categories: [],
  topics: []
})

export const mutations = {
  SET_TOPICS(state, payload) {
    state.topics = payload
  }
}

export const actions = {
  getTopics({ state, commit }) {
    if (state.topics?.length) return state.topics

    return this.$api('getHelpimiTopics', {
      params: {
        project_id: this.$siteConfig.HELPIMI_SITE_ID,
        count: 499,
        status: 'active'
      }
    }).then(({ data }) => {
      commit('SET_TOPICS', data)
      return data
    })
  }
}
