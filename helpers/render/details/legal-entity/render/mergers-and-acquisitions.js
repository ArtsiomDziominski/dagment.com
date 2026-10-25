export default ({ profile, items, headers, options }) => {
  const { roles, dateTypes, mergersAndAcquisitionsData, indicators, specifications } = options
  const { participants } = profile
  const rolesNames = roles.map((a) => a.name)
  const rolesRemains = [...roles]

  return items.map((a) => {
    const result = []

    for (const header of headers) {
      if (rolesNames.includes(header)) {
        const role = rolesRemains.find((a) => a.name === header)
        const roleIndex = rolesRemains.findIndex((a) => a.name === header)

        if (role) rolesRemains.splice(roleIndex, 1)

        if (role?.legal_entity_id) {
          const found = participants.find((a) => a.legal_entities.id === role.legal_entity_id)
          if (found) {
            const isItProfile = profile.legal_entities.id === found.legal_entities.id
            if (isItProfile) result.push(found.legal_entities.name)
            else result.push(found.legal_entities.profile_link_html)
          }
        } else result.push('')
      } else if (header === 'Amount') {
        if (a.amounts?.[0]) {
          const { value, currency_name } = a.amounts[0]
          result.push([value, currency_name].filter((a) => a).join(' '))
        } else result.push('')
      } else if (dateTypes.includes(header)) {
        const date = a.dates?.find((b) => b.type_name === header)
        result.push(date.date_full || date.date_year)
      } else if (mergersAndAcquisitionsData.includes(header)) {
        const item = a.merger_and_acquisition_data.find((a) => a.type_name === header)
        result.push(item.value || '')
      } else if (indicators.includes(header)) {
        const item = a.indicators.find((a) => a.type_name === header)
        result.push(item.value || '')
      } else if (specifications.includes(header)) {
        const item = a.specifications.find((a) => a.type_name === header)
        result.push(item.value || '')
      } else if (header === 'Type') result.push(a.kind_name)
    }

    return { fields: result, dropdown: [] }
  })
}
