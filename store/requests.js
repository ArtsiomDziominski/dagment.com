export const actions = {
  getLocations({ commit }, payload) {
    return this.$api('getLocations', {
      params: { arrays: 'translations', ...payload.params }
    }).then((res) => {
      if (!res.data) return []
      return res.data.map((e) => ({
        ...e,
        name: e.translations[0].name || e.translations[0].short_name
      }))
    })
  },
  getIndustries({ commit }, payload) {
    return this.$api('getIndustries', {
      params: { arrays: 'translations', ...payload.params }
    }).then((res) => {
      if (!res.data) return []
      return res.data.map((e) => ({
        ...e,
        name: e.translations[0].name || e.translations[0].short_name
      }))
    })
  }
}
