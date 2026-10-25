import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  const { identifiersTypeNames, dates, permitsData, indicators } = options
  const { getValue, getDateValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Authority') result.push(a.authority_name)
      else if (header === 'Authority location') result.push(a.authority_location_name)
      else if (identifiersTypeNames.includes(header)) result.push(a.original_identification_number)
      else if (dates.includes(header)) result.push(getDateValue(a.dates, header))
      else if (header === 'Purpose')
        result.push(a.products_and_services?.service_name || a.products_and_services?.product_name)
      else if (permitsData.includes(header)) result.push(getValue(a.permit_data, header))
      else if (indicators.includes(header)) result.push(getValue(a.indicators, header))
      else if (header === 'Role') result.push(a.roles?.[0]?.role_name || '')
      else if (header === 'Status') result.push(a.statuses?.[0]?.status_name || '')
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
