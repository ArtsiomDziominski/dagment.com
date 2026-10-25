import initHeaders from './init-headers'
import initSeo from './init-seo'
import initCache from './init-cache'
import initComparison from './init-comparison'
import sendVisitorsStats from './send-visitors-stats'
// import oauth from './oauth'

export default async (
  { state, commit, dispatch },
  { redirect, req, store, route, query },
  { $axios, $cookie, $siteConfig }
) => {
  const allCookies = $cookie.getAll()
  const hadUID = allCookies.uid || false
  let token

  if (allCookies.token) token = allCookies.token

  const { setUTM, setUID } = initSeo({
    $cookie,
    $route: route,
    $siteConfig
  })

  if (!token && !hadUID) {
    const uid = setUID()

    sendVisitorsStats({
      $axios,
      $route: route,
      $siteConfig,
      uid,
      user: state.auth.user
    })
  }

  setUTM()

  // if (!token && query && query.code) {
  //   token = await oauth('google', {
  //     $route: route,
  //     $axios,
  //     $cookie,
  //     $siteConfig
  //   })
  // }
  dispatch('uno/setCountries')
  if (token) {
    commit('auth/SET_TOKEN', token)
    await dispatch('auth/getUserData').catch(() => {})
  }

  initCache({ allCookies, store })
  initHeaders({ commit, $cookie: allCookies })
  initComparison({ allCookies, store })
}
