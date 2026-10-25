import renderUtil from '@/helpers/logic/util/render'

const dropdown = {
  Jurisdiction: (profile) => {
    const { legal_entities } = profile
    const {
      registry_location_id: id,
      registry_location_name: name,
      registry_location_uri: uri
    } = legal_entities
    return [
      [`${name} companies`, `/companies/search/f/jurisdiction-${uri}-${id}/`],
      [
        `Newly registered companies in ${name} in 7 days`,
        `/companies/search/f/newly-registered-7-days-jurisdiction-${uri}-${id}/`
      ],
      [
        `Newly registered companies in ${name} in 14 days`,
        `/companies/search/f/newly-registered-14-days-jurisdiction-${uri}-${id}/`
      ],
      [
        `Newly registered companies in ${name} in 30 days`,
        `/companies/search/f/newly-registered-30-days-jurisdiction-${uri}-${id}/`
      ]
    ]
  },
  'Parent company jurisdiction': (profile) => {
    const { location_id, location_name, location_uri } = profile.legal_entities.addresses.find(
      (a) => a.type === 'parent_company'
    )
    return [
      [
        `${location_name} companies`,
        `/companies/search/f/jurisdiction-${location_uri}-${location_id}/`
      ]
    ]
  },
  Kind: (profile) => {
    const { legal_entities } = profile
    const {
      kind_name,
      kind_id,
      kind_uri,
      registry_location_id,
      registry_location_name,
      registry_location_uri
    } = legal_entities
    const result = [[`${kind_name} companies`, `/companies/search/f/kind-${kind_uri}-${kind_id}/`]]

    if (registry_location_id && registry_location_name && registry_location_uri)
      result.push([
        `${kind_name} companies located in ${registry_location_name}`,
        `/companies/search/f/kind-${kind_uri}-${kind_id}-address-${registry_location_uri}-${registry_location_id}/`
      ])
    return result
  }
}
const computeParentJurisdictionLink = (profile, $renderLocation) => {
  const { location_id, location_name, location_uri } = profile.legal_entities.addresses.find(
    (a) => a.type === 'parent_company'
  )
  return $renderLocation(location_id, location_name, location_uri)
}
const config = {
  Jurisdiction: 'jurisdiction_html', // TODO: move to config
  'Parent company jurisdiction': 'location_name:legal_entities.addresses.type=parent_company',
  Status: 'legal_entities.status_html',
  'Company number': 'legal_entities.original_identification_number',
  'Registration date': 'date_full:legal_entities.dates.type=legal_entity_registration_actual',
  Type: 'legal_entities.type_name',
  'Non-profit type': 'legal_entities.nonprofit_type_name',
  Subtype: 'legal_entities.subtype_name',
  Kind: 'legal_entities.kind_html', // TODO: move to config
  Duration: 'legal_entities.duration_type_name',
  'Limited / Unlimited': 'legal_entities.private_company_type_name',
  'Public / Private': 'legal_entities.public_type_name'
}
export default (profile, { $renderLocation }) => {
  const result = {}

  for (const header in config) {
    const path = config[header]
    let value
    if (path.includes(':')) value = renderUtil.newMethodForGetValue(profile, path)
    else value = renderUtil.getValueFromPath(profile, path)

    // TODO: Hardcode
    if (value && header === 'Parent company jurisdiction')
      value = computeParentJurisdictionLink(profile, $renderLocation)

    if (value) {
      if (dropdown[header]) {
        result[header] = { html: value, options: dropdown[header](profile) }
      } else result[header] = value
    }
  }

  return result
}
