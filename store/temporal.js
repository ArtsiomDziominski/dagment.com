export const state = () => ({
  type: null,
  count: null,
  params: null,
  items: null
})

export const mutations = {
  set(state, { type, count, params = null, items }) {
    state.type = type
    state.count = count
    state.params = params
    state.items = items
  },
  clear(state) {
    state.type = null
    state.count = null
    state.params = null
    state.items = null
  }
}
