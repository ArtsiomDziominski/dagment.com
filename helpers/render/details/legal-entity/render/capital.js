export default ({ items, headers, relevances }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Relevance') result.push(relevances[a.is_current])
      else if (header === 'Total capital') result.push(a.total_price)
      else if (header === 'Shares') result.push(a.value)
      else if (header === 'Share par value') result.push(a.par_value)
      else if (header === 'Currency') result.push(a.currency_name)
      else if (header === 'Kind') result.push(a.kind_name)
      else if (header === 'Type') result.push(a.type_name)
      else if (header === 'Class') result.push(a.class_name)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
