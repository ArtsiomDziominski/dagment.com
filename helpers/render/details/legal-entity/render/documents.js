export default ({ items, headers }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Type') result.push(a.type_name)
      else {
        const documentDataType = a.document_data?.find((b) => b.type_name === header)
        const dateType = a.dates?.find((b) => b.type_name === header)
        if (documentDataType) result.push(documentDataType.value)
        else if (dateType) result.push(dateType.date_full || dateType.date_year)
        else result.push('')
      }
    }

    return { fields: result, dropdown: [] }
  })
