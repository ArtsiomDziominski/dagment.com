// Prerendered pages are anonymous. Restore visitor state after hydration.
export default async ({ store, nuxtState }) => {
  const init = () => store.dispatch('nuxtServerInit', store.app.context)
  if (nuxtState && nuxtState.serverRendered && !nuxtState.spa) {
    if (process.static) window.onNuxtReady(init)
    return
  }
  await init()
}
