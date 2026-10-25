<template lang="pug">
  nuxt-child
</template>

<script>
export default {
  name: 'Dashboard',
  async asyncData({ $api, store, redirect }) {
    const user = store.state.auth.user
    if (!user) redirect('/')

    await Promise.all([
      $api('getBalance'),
      store.dispatch('dashboard/getProducts').catch(() => {}),
      store.dispatch('history/getFilters').catch(() => {}),
      store.dispatch('watchlists/getWatchlistsFilters').catch(() => {}),
      store.dispatch('tracking/getExistingTrackingsFilters').catch(() => {}),
      store.dispatch('tracking/getNewTrackingsFilters').catch(() => {})
    ]).catch(() => {})
  }
}
</script>
