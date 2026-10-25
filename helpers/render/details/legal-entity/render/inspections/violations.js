import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  // TODO
  const { dates, inspectionsAndViolations, indicators, specifications } = options
  const { getDateValue, getValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Authority') result.push(a.authority_name)
      else if (dates.includes(header)) result.push(getDateValue(a.dates, header))
      else if (inspectionsAndViolations.includes(header))
        result.push(getValue(a.inspections_and_violations_data, header))
      else if (indicators.includes(header)) result.push(getValue(a.indicators, header))
      else if (specifications.includes(header)) result.push(getValue(a.specifications, header))
      else if (header === 'Broken law') result.push(a.broken_laws?.[0]?.law_name)
      else if (header === 'Level') result.push(a.violation_levels?.[0]?.violation_level_name)
      else if (header === 'Type') result.push(a.violation_types?.[0]?.violation_type_name)
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
