export default ({ $cookie, $ls, $store, $siteConfig }) => {
  const unoCookie = $cookie.get('uno') || []
  const unoLS = $ls.get('uno') || {}
  const entities = $store.state.uno.storedEntities.filter((e) => !unoCookie.includes(e))

  entities.forEach((entity) => {
    unoLS[entity] = $store.state.uno[entity]
    unoCookie.push(entity)
  })

  $ls.set('uno', unoLS)

  $cookie.set('uno', unoCookie, {
    path: '/',
    maxAge: 60 * 60 * 24 * 1
  })
}
