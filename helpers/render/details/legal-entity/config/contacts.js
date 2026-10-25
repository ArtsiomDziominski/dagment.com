export default (items) => {
  const headers = ['Type', 'Contact']
  const types = [...new Set(items.map((a) => a.type)), 'All']
  return {
    name: 'Contacts',
    headers,
    items,
    types,
    counts: ['10', '50']
  }
}
