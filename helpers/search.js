const menuActions = ({ action, item, renderType, entityType, ctx }) => {
  const actions = {
    'edit-watchlist': (item) => ctx.$setPopup('edit-watchlist', item),
    'delete-watchlist': (item) => ctx.$setPopup('delete-watchlist', item),
    'add-to-watchlist': (item) => ctx.$setPopup('add-to-watchlist', [item]),
    'track-changes': () => {
      return
    },
    delete: (item) =>
      ctx.$setPopup('remove', {
        type: renderType,
        entityType,
        items: [item]
      }),
    'view-list': (item) => {
      ctx.navigate({ href: `${ctx.$route.path}${item.number}/` })
    },
    'view-profile': (item) => {
      window.open(
        ctx.localePath(`/datasets/view/${item.id}`),
        '_blank',
        'noopener,noreferrer'
      )
    }
  }

  actions[action]?.(item)
}

const getBreadcrumbsCountsDatasets = async ({ routeName, params, $store, $api }) => {
  const countParams = Object.keys(params).length
  if (countParams > 1) return ''

  let settings = { api: '', id: '',  }
  if (['/datasets/search/', '/datasets/search/previews/'].includes(routeName)) {
    if ($store.state.search.datasetsCounts) return $store.state.search.datasetsCounts.toLocaleString('en-US')
    const response = await $api('getDatasetsStats', { params: { interval: 'day', count: 1, entity_type: 'dataset' } })
    const count = response.data[0].data[0].count_total ? response.data[0].data[0].count_total.toLocaleString('en-US') : null
    $store.commit('search/setDatasetsCounts', count)
    return count
  }
  else if (params?.authorityUri) settings = { api: 'getDatasetsFiltersAuthorities', id: params.authorityUri.split('-').at(-1), filter: 'd_authority' }
  else if (params?.jurisdictionUri) settings = { api: 'getDatasetsFiltersLocations', id: params.jurisdictionUri.split('-').at(-1), filter: 'd_location' }
  else if (params?.categoryUri) settings = { api: 'getDatasetsFiltersCategories', id: params.categoryUri.split('-').at(-1), filter: 'd_category' }
  else if (params?.tagUri) settings = { api: 'getDatasetsFiltersTags', id: params.tagUri.split('-').at(-1), filter: 'd_tag' }

  if ($store.state.search.resFilters?.[settings.filter]?.length) {
    const storeMatchingRecords = $store.state.search.resFilters?.[settings.filter].find(item => (item.id) === String(settings.id))?.matching_records
    if (storeMatchingRecords) storeMatchingRecords.toLocaleString('en-US')
  }

  const response = await $api(settings.api, { params: { id: settings.id } })
  const matching_records = response.data.find(item => String(item.id) === String(settings.id))?.matching_records
  return (matching_records || 0).toLocaleString('en-US')
}

const getFiltersFormat = ({ key, value, item }, selectedFiltersPopupNotSaved) => {
  const selected = [...selectedFiltersPopupNotSaved]
  switch (key) {
    case 'value':
      const selectedIndex = selected.findIndex(s => s.id === value.id)
      if (selectedIndex !== -1) selected.splice(selectedIndex, 1)
      else selected.push(value)
      break
    case 'min':
    case 'max':
    case 'from':
    case 'to':
    case 'availability':
      const itemIndex = selected.findIndex(s => s.id === item.id)
      if (itemIndex !== -1) selected[itemIndex] = { ...selected[itemIndex], [key]: value }
      else selected.push({ ...item, [key]: value })
      break
  }
  return [...selected]
}

export default {
  menuActions,
  getBreadcrumbsCountsDatasets,
  getFiltersFormat
}
