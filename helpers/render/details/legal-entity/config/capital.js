export default (items) => {
  return {
    name: 'Capital',
    headers: [
      'Total capital',
      'Shares',
      'Share par value',
      'Currency',
      'Kind',
      'Type',
      'Class',
      'Relevance'
    ],
    relevance: true,
    items,
    counts: ['10', '50']
  }
}
