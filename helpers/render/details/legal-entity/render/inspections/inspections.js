import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  // TODO
  const { dates, addressComponentsTypeNames, indicators, specifications } = options
  const { getAddressValue, getDateValue, getValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Authority') result.push(a.authority_name)
      else if (header === 'Identifier') result.push(a.original_identification_number)
      else if (dates.includes(header)) result.push(getDateValue(a.dates, header))
      else if (addressComponentsTypeNames.includes(header)) {
        const address = getAddressValue(a.addresses, header)
        result.push(address)
      } else if (indicators.includes(header)) result.push(getValue(a.indicators, header))
      else if (specifications.includes(header)) result.push(getValue(a.specifications, header))
      else if (header === 'Status') result.push(a.statuses?.[0]?.status_name)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
