import detailsUtil from '@/helpers/render/details/details-util'

export default ({ items, headers, options }) => {
  // TODO
  const { addressComponentsTypeNames, dates } = options
  const { getAddressValue, getValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === '#') result.push(a.original_identification_number)
      else if (header === 'Name') result.push(a.purpose_name)
      else if (header === 'Amount') result.push()
      else if (addressComponentsTypeNames.includes(header)) {
        const address = getAddressValue(a.addresses, header)
        result.push(address)
      } else if (header === 'Employees')
        result.push(a.employees_number?.[0]?.employees_number_name || '')
      else if (header === 'Industry') result.push(a.industries?.[0]?.industry_name || '')
      else if (dates.includes(header)) result.push(getValue(a.dates, header))
      else if (header === 'Role') result.push(a.roles?.[0]?.role_name || '')
      else result.push('')
    }

    return { fields: result, dropdown: [] }
  })
}
