export default (items) => {
  return {
    name: 'Statuses',
    headers: ['Status', 'Relevance'],
    items,
    relevance: true,
    counts: ['10', '50', 'All']
  }
}
