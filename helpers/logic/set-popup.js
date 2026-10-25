export default (ctx) => (type, payload) => {
  const store = ctx.store
  if (type === null) return store.commit('setPopup', null)
  const types = [
    'payment',
    'add-to-tracking',
    'add-new-watchlist',
    'add-to-watchlist',
    'save-table-settings',
    'load-table-settings',
    'save-export-settings',
    'load-export-settings',
    'save-filters',
    'load-filters',
    'purchase-confirmation',
    'export'
  ]

  if (type === 'cancel-subscription') {
    if (!store.getters['dashboard/hasSubscription']) return
  }

  if (!store.state.auth.user && types.includes(type))
    return store.commit('setPopup', 'sign-in-to-proceed')

  store.commit('setPopup', { type, payload })
}
