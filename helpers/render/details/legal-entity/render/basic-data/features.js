const getDropdownOptions = (profile, item) => {
  const { legal_entities } = profile
  const {
    registry_location_id: id,
    registry_location_name: name,
    registry_location_uri: uri
  } = legal_entities

  const result = [
    [
      `${item.type_name || item.type} companies`,
      `/companies/search/f/indicator-${item.type_uri || item.type}/`
    ],
    [
      `${item.type_name} companies in ${name}`,
      `/companies/search/f/indicator-${item.type_uri}-jurisdiction-${uri}-${id}/`
    ]
  ]

  return result
}
export default ({ profile, items, headers, relevances, values }) =>
  items.map((a) => {
    const result = []

    for (const header of headers) {
      if (header === 'Relevance') result.push(relevances[a.is_current])
      else if (header === 'Value') result.push(values[a.value])
      else if (header === 'Feature') result.push(a.type_name)
      else result.push('')
    }

    return { fields: result, dropdown: getDropdownOptions(profile, a) }
  })
