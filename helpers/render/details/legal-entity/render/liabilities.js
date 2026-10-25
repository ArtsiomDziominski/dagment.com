import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  const { dates, liabilitiesData, indicators, specifications } = options
  const { getValue, getDateValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Type') result.push(a.type_name)
      else if (header === 'Type') result.push(a.purpose_name)
      else if (header === 'Amount') result.push()
      else if (dates.includes(header)) result.push(getDateValue(a.dates, header))
      else if (liabilitiesData.includes(header)) result.push(getValue(a.liability_data, header))
      else if (indicators.includes(header)) result.push(getValue(a.indicators, header))
      else if (specifications.includes(header)) result.push(getValue(a.specifications, header))
      else if (header === 'Status') result.push(a.statuses?.[0]?.status_name)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
