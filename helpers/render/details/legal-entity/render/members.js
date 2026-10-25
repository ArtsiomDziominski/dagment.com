export default ({ items, headers, options }) =>
  items.map((a) => {
    const { contacts, dateTypes } = options
    const result = []

    for (const header of headers) {
      if (header === 'Name') result.push(getName(a))
      else if (header === 'Position') result.push('')
      else if (header === 'Address') result.push(getAddress(a.addresses))
      else if (dateTypes.includes(header)) {
        const dateType = a.dates?.find((b) => b.type_name === header)
        if (dateType) result.push(dateType.date_full || dateType.date_year)
        else result.push('')
      } else if (contacts.includes(header)) {
        const matchingContacts = a.contacts?.filter((b) => b.type_name === header) || []
        const value = matchingContacts
          .map((c) => `<div style="margin-bottom: 4px;">${c.contact}</div>`)
          .join('')

        result.push(value)
      } else result.push('')
    }

    return { fields: result, dropdown: [] }
  })

const getName = (item) => {
  let names = item.names || item.participant_names

  if (!names) names = []

  const memberTypes = {
    legal_entity: () => {
      const types = [
        'legal_entity_legal_name_full_current',
        'legal_entity_legal_name_mixed_current',
        'legal_entity_legal_name_short_current',
        'legal_entity_legal_name_clean_current',
        'legal_entity_trade_name_current',
        'legal_entity_legal_name_mixed'
      ]
      return findOneOfMany(names, types)
    },
    individual: () => {
      if (names.find((e) => e.type === 'individual_full_name')) {
        return findOneOfMany(names, ['pindividual_full_name'])
      } else {
        const types = [
          'individual_first_name',
          'individual_middle_name',
          'individual_patronymic',
          'individual_last_name',
          'pindividual_name_postfix'
        ]
        return joinedName(names, types)
      }
    },
    authority: () => {
      const types = [
        'authority_level_1_current',
        'authority_level_2_current',
        'authority_level_3_current',
        'authority_level_4_current'
      ]
      return joinedName(names, types)
    },
    mixed: () => findOneOfMany(names, ['mixed_name'])
  }

  return memberTypes[item.type]()
}

const findOneOfMany = (names, types) => {
  for (const type of types) {
    const found = names.find((a) => a.type === type)
    if (found) return found.name
  }
  return ''
}
const joinedName = (names, types) => {
  return types
    .map((a) => names.find((b) => b.type === a)?.name || '')
    .filter((a) => a)
    .join(' ')
}

const getAddress = (addresses) => {
  if (!addresses) return ''
  const [address] = addresses
  const components = address.address_components
  const hasStateName = components.find((e) => e.type === 'state_name')
  const hasCountryName = components.find((e) => e.type === 'country_name')
  let types

  if (components.find((e) => e.type === 'complete_address')) types = ['complete_address']
  else if (components.find((e) => e.type === 'address_line_1'))
    types = [
      'address_line_1',
      'address_line_2',
      'address_line_3',
      'address_line_4',
      'county_name',
      hasStateName ? 'state_name' : 'state_code',
      'post_code'
    ]
  else
    types = [
      'room_number',
      'house_number',
      'building_number',
      'street_name',
      'street_type',
      'locality_name',
      'county_name',
      hasStateName ? 'state_name' : 'state_code',
      hasCountryName ? 'country_name' : 'country_code',
      'post_code'
    ]

  return types
    .map((type) => components.find((f) => f.type === type))
    .filter((e) => e)
    .map((e) => e.name)
    .join(' ')
}
