export default ({ items, headers, relevances, options }) =>
  items.map((a) => {
    const { dateTypes } = options
    const result = []

    for (const header of headers) {
      if (header === 'Size') result.push(a.html)
      else if (dateTypes.includes(header)) {
        const found = a.types_by_size_dates?.find((b) => b.type_name === header)
        if (found) result.push(a.date_full || a.date_year)
      } else if (header === 'Relevance') result.push(relevances[a.is_current])
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
