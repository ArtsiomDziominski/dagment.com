import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  const { dates, indicators, specifications } = options
  const { getValue, getDateValue, getIcon } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Name') result.push(a.product_id)
      else if (header === 'Brand') result.push(a.authority_location_name)
      else if (dates.includes(header)) result.push(getDateValue(a.dates, header))
      else if (indicators.includes(header)) result.push(getIcon(getValue(a.indicators, header)))
      else if (specifications.includes(header)) result.push(getValue(a.specifications, header))
      else if (header === 'Role') result.push(a.roles?.[0]?.role_name || '')
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
