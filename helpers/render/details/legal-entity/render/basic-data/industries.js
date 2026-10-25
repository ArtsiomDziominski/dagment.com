export default ({ items, headers, values, options }) =>
  items.map((a) => {
    const { indicators, dateTypes, indicatorsTypes } = options
    const result = []

    for (const header of headers) {
      if (header === 'Industry') result.push(a.html)
      else if (indicators.includes(header)) {
        const found = a.industry_indicators?.find((b) => b.type_name === header)
        if (found) result.push(values[found.value])
      } else if (dateTypes.includes(header)) {
        const found = a.industry_dates?.find((b) => b.type_name === header)
        if (found) result.push(a.date_full || a.date_year)
      } else if (indicatorsTypes.includes(header)) {
        const found = a.industry_indicators?.find((b) =>
          b.industry_indicator_data?.find((c) => c.type_name === header)
        )
        if (found) result.push(found.value)
      } else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
