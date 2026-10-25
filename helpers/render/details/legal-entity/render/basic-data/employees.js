import detailsUtil from '@/helpers/render/details/details-util'

const getDropdownOptions = (profile, item) => {
  const { legal_entities } = profile
  const {
    registry_location_id: id,
    registry_location_name: name,
    registry_location_uri: uri
  } = legal_entities

  const { employees_number_uri } = item
  const result = [
    [
      `${employees_number_uri} employee companies`,
      `/companies/search/f/employees-${employees_number_uri}/`
    ],
    [
      `${employees_number_uri} employee companies in ${name}`,
      `/companies/search/f/employees-${employees_number_uri}-jurisdiction-${uri}-${id}/`
    ]
    // TODO: Not completed
    // [
    //   `{employees_number_name} employee {industry_name} companies`,
    //   `/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}/`
    // ],
    // [
    //   `{employees_number_name} employee {industry_name} companies in {jurisdiction_name}`,
    //   `/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/`
    // ]
  ]

  return result
}

export default ({ profile, items, headers, relevances, options }) => {
  const { dates } = options
  const { getDateValue } = detailsUtil

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Employees #') result.push(a.number)
      else if (header === 'Employees') result.push(a.html)
      else if (dates.includes(header)) result.push(getDateValue(a.employees_number_dates, header))
      else if (header === 'Relevance') result.push(relevances[a.is_current])
      else result.push('')
    }

    return { fields: result, dropdown: getDropdownOptions(profile, a) }
  })
}
