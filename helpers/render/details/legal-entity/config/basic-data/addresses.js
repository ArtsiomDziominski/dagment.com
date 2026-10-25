export default (items) => {
  const uniqAddressComponents = items
    .map((a) => a.address_components?.map((b) => b.type_name) || [])
    .flat()
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort()
  const headers = ['Address type', ...uniqAddressComponents, 'Relevance']

  return {
    name: 'Addresses',
    headers,
    items,
    relevance: true,
    types: ['All'],
    counts: ['10', '50', 'All']
  }
}
