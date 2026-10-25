export default {
  BASE_URL: '__api_url__/users/api/v1',
  endpoints: {
    getWatchlists: '/__domain__/watchlists/users/:user_id',
    postWatchlists: '/__domain__/watchlists/users/:user_id',
    deleteWatchlists: '/watchlists',
    patchWatchlists: '/watchlists/:id',
    getWatchlistObjects: '/watchlists/:id',
    postWatchlistObjects: '/watchlists/:id/objects',
    deleteWatchlistObjects: '/watchlist_objects',
    deleteWatchlistsTags: '/watchlist_tags',
    getWatchlistsFilters: '/__domain__/watchlists/users/:user_id/filters'
  }
}
