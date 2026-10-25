export default ({ items: accounting, headers, options }) => {
  const { dates } = options
  return accounting.map((account) => {
    const { items } = account
    const result = []

    for (const header of headers) {
      if (header === 'Line') result.push(account.type_name)
      else if (dates.includes(header)) {
        const found = items.find((a) => a.date.type_name === header)
        if (found) result.push(found.accounting_lines[0]?.value || '')
        else result.push('')
      } else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
