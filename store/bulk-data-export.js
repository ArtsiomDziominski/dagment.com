export const state = () => ({
  readyForExport: false
})

export const mutations = {
  setReady(state, payload) {
    state.readyForExport = payload
  }
}
