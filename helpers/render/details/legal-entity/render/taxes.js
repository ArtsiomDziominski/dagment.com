export default ({ items: taxes, headers, options }) => {
  const { dates, amounts } = options
  return taxes.map((tax) => {
    const { items } = tax
    const result = []

    for (const header of headers) {
      if (header === 'Tax') result.push(`<div class="ws-nowrap">${tax.type_name}</div>`)
      else if (header === 'Authority') result.push(tax.tax_authorities?.[0]?.authority_name)
      else if (dates.includes(header)) {
        const found = items.find((a) => a.dates.find((date) => date.type_name === header))
        if (found) result.push(found.amounts[0]?.value || '')
        else result.push('')
      }
      // else if (amounts.includes(header)) {
      //   result.push('')
      //   // const found = amounts.find((b) => b.type_name === header)
      //   // if (found) result.push(found.value)
      //   // else result.push('')
      // }
      else if (header === 'Exemptions') result.push(tax.tax_exemptions?.[0]?.tax_exemption_name)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
