export default (headersIds, values) => {
  const result = {}
  for (const header of headersIds) {
    if (['jurisdiction', 'size', 'status'].includes(header)) {
      result[header] = values[header]
    } else if (header === 'registration_date') {
      result.dates = {
        date: {
          type: 'Registration date',
          date_full: values[header]
        }
      }
    }
  }
  return result
}
