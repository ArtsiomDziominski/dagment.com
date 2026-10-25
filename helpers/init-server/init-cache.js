export default ({ allCookies, store }) => {
  const { legal_entity_default_statistics } = allCookies

  if (legal_entity_default_statistics) {
    store.commit('statistics/setDefault', {
      entityType: 'legal_entity',
      statistics: legal_entity_default_statistics
    })
  }
}
