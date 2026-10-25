export default (items) => {
  const dateTypes = []
  const headers = ['Feature', 'Value', ...dateTypes, 'Relevance']

  return {
    name: 'Features',
    headers,
    items,
    relevance: true,
    counts: ['10', '50', 'All']
  }
}
