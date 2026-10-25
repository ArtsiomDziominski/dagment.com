import util from '@/helpers/logic/util/util'

export default (routeName, $store) => {
  if (routeName.includes('/search/')) return $store.state.search.parameters
  else if (routeName === '/companies/monitoring/updates/') {
    const items = $store.state.tracking.existing.legal_entity.items
    return {
      le_le_id: util.unique(items.map((a) => a.object_id)).join('|')
    }
  }
  return {}
}
