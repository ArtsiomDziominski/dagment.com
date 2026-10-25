import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  const { addressComponentsTypeNames, facilities, indicators, specifications } = options
  const { getAddressValue, getValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Type') result.push(a.types?.[0]?.facility_type_name)
      else if (addressComponentsTypeNames.includes(header)) {
        const address = getAddressValue(a.addresses, header)
        result.push(address)
      } else if (facilities.includes(header)) result.push(getValue(a.facility_data, header))
      else if (indicators.includes(header)) result.push(getValue(a.indicators, header))
      else if (specifications.includes(header)) result.push(getValue(a.specifications, header))
      else if (header === 'Role') result.push(a.roles?.[0]?.role_name || '')
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
