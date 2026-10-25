// In a static (SPA) build nuxtServerInit never runs, so run it on the client
export default async ({ store, nuxtState }) => {
  if (nuxtState && nuxtState.serverRendered && !nuxtState.spa) return
  await store.dispatch('nuxtServerInit', store.app.context)
}
