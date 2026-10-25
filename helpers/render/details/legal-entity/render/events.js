export default ({ items, headers }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Type') result.push(a.types[0].event_type_name)
      else {
        const foundDateType = a.dates?.find((b) => b.type_name === header)
        if (foundDateType) result.push(foundDateType.date_full || foundDateType.date_year)
        result.push('')
      }
    }

    return { fields: result, dropdown: [] }
  })
