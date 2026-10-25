const getDropdownOptions = (profile, item) => {
  const { legal_entities, industries } = profile
  const {
    registry_location_id: id,
    registry_location_name: name,
    registry_location_uri: uri
  } = legal_entities

  const result = [
    [`Companies located in ${name}`, `/companies/search/f/address-${uri}-${id}/`],
    [
      `Companies with ${item.type_name} address located in ${name}`,
      `/companies/search/f/address-${uri}-${id}-type-${item.type_uri}/`
    ]
  ]

  // TODO: Not completed
  // if (industries) {
  //   result.push([
  //     `Newly registered companies in ${name} in 14 days`,
  //     `/companies/search/f/newly-registered-14-days-jurisdiction-${uri}-${id}/`
  //   ])
  // }

  return result
}

export default ({ profile, items, headers, relevances }) =>
  items.map((a) => {
    const fields = headers.map((header) => {
      if (header === 'Relevance') return relevances[a.is_current]
      else if (header === 'Address type') return a.type_name
      else if (a.address_components)
        return a.address_components.find((b) => b.type_name === header)?.name || ''
      return ''
    })
    return { fields, dropdown: getDropdownOptions(profile, a) }
  })
