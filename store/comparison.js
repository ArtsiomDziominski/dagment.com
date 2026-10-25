export const state = () => ({
  items: []
})

export const mutations = {
  addItems(state, items = []) {
    state.items = this.$util.unique([...state.items, ...items])
    this.$cookie.set('comparison_companies', state.items)
  },
  clear(state) {
    state.items = []
    this.$cookie.set('comparison_companies', [])
  }
}
