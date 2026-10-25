export default ({ items, headers, relevances }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Name') result.push(a.name_components?.[0]?.name)
      else if (header === 'Type') result.push(a.name_components?.[0]?.type_name)
      else if (header === 'Relevance') result.push(relevances[a.is_current])
      else {
        const found = a.name_dates?.find((a) => a.type_name === header)
        if (found) {
          const { date_full, date_year } = found
          const date = date_full || date_year
          if (date) result.push(`<div class="ws-nowrap">${String(date).split(' ')[0]}</div>`)
        } else result.push('')
      }
    }

    return { fields: result, dropdown: [] }
  })
