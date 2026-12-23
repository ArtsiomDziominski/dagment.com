import initServer from '@/helpers/init-server/init-server'

export const state = () => ({
  headers: {},
  // TODO: Hardcode
  tableStyle: {
    '/companies/monitoring/new/add/': 'style-1',
    '/companies/monitoring/new/edit/{tracking_number}/': 'style-1'
  },
  popup: null,
  sideSheet: null,
  notice: null,
  isSidebarShow: true,
  loadedFilters: null,
  full_access_users: [3, 4, 5, 6, 7],
  exportSettings: null,
  companyName: null
})

export const mutations = {
  setLoadedFilters(state, payload) {
    state.loadedFilters = payload
  },
  setHeaders(state, { pageName, headers }) {
    state.headers[pageName] = headers
  },
  setTableStyle(state, { pageName, style }) {
    state.tableStyle[pageName] = style
  },
  setPopup(state, payload) {
    if (payload !== null && !payload.type) state.popup = { type: payload }
    else state.popup = payload
  },
  setSideSheet(state, payload) {
    state.sideSheet = payload
  },
  setNotice(state, payload) {
    state.notice = payload
  },
  toggleSidebar(state, payload = null) {
    if (payload === null) state.isSidebarShow = !state.isSidebarShow
    else state.isSidebarShow = payload
  },
  setExportSettings(state, payload) {
    state.exportSettings = payload
  },
  setCompanyName(state, payload) {
    state.companyName = payload
  }
}

export const actions = {
  async nuxtServerInit(store, ctx) {
    if (process.static && process.server) return
    await initServer(store, ctx, {
      $axios: this.$axios,
      $cookie: this.$cookie,
      $siteConfig: this.$siteConfig
    })
  }
}
