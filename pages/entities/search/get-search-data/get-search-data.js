// TODO: TEMPORARY SOLUTION
import countryCodes from '@/helpers/logic/util/render-location/country-codes'
import $util from '@/helpers/logic/util/util'

// prettier-ignore
const parametersKeys = {
  legal_entity: {
    '{location_uri}-{location_id}': () => 'le_le_registry_locations[availability=is_any_of]',
    'address-{location_uri}-{location_id}': () => 'le_le_address_locations[availability=is_any_of][is_current=][type=]',
    '{address_type_uri}': () =>`le_le_address_locations[availability=is_any_of][is_current=][type=]`,
    '{industry_uri}-{industry_id}': () => 'le_le_industries[availability=is_any_of]',
    '{indicator_uri}': (indicatorType) => `le_le_indicators[availability=is_any_of][is_current=][type=${indicatorType}]`,
    '{employees_number_uri}': () => 'le_le_employees_number[availability=is_any_of][is_current=]',
    '{n}-days': () => 'le_le_dates_full[availability=is_any_of][is_current=][type=legal_entity_registration_actual]:from',
    '{size_uri}': () => 'le_le_types_by_size[availability=is_any_of][is_current=]',
    '{kind_uri}-{kind_id}': () => 'le_le_kinds[availability=is_any_of]',
    '{contact_type_uri}': () => 'le_ct_contact_types[availability=is_any_of]',
  },
  real_estate: {
    '{location_uri}-{location_id}': () => 're_re_real_estate_registry_locations[availability=is_any_of]',
    'address-{location_uri}-{location_id}': () => 'le_le_address_locations[availability=is_any_of][is_current=][type=]',
    '{category_uri}-{category_id}': () => 're_re_categories[availability=is_any_of]',
    '{indicator_uri}': () => 're_re_real_estate_indicator_types[availability=is_any_of]',
    '{land_use_uri}-{land_use_id}': () => 're_re_land_use[availability=is_any_of]',
    '{property_use_uri}-{property_use_id}': () => 're_re_property_use[availability=is_any_of]',
    '{type_uri}-{type_id}': () => 're_re_types[availability=is_any_of]'
  },
  member: {
    // '{location_uri}-{location_id}': () => 'le_mb_registry_locations[availability=is_any_of]',
    '{position_uri}-{position_id}': () => 'le_mb_positions[availability=is_any_of]',
    'address-{location_uri}-{location_id}': () => 'le_mb_address_locations[availability=is_any_of][is_current=][type=]',
    '{contact_type_uri}': () => 'le_mb_contact_types[availability=is_any_of]',
  }
}

const getFrom = (daysUri) => {
  const ONE_DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000
  const dateNow = new Date().getTime()
  const daysInMilliseconds = Number(daysUri) * ONE_DAY_IN_MILLISECONDS
  const date = new Date(dateNow - daysInMilliseconds)
  const year = date.getFullYear()
  const month = ('0' + (date.getMonth() + 1)).slice(-2)
  const day = ('0' + date.getDate()).slice(-2)
  const from = [year, month, day].join('-')
  return from
}
const computeCompaniesContacts = (routeName) => {
  let paramValue = 'empty'
  if (routeName && routeName.includes('/contacts/search/f/type-email')) paramValue = 'email'
  else if (routeName && routeName.includes('/contacts/search/f/type-fax')) paramValue = 'fax'
  else if (routeName && routeName.includes('/contacts/search/f/type-phone')) paramValue = 'phone'
  else if (routeName && routeName.includes('/contacts/search/f/type-webside')) paramValue = 'website'
  return { 'le_ct_contact_types[availability=is_any_of]': paramValue }
}

const computeConfig = async (routeName, paramsKeys, { params, resFilters, $api }) => {
  const {
    jurisdictionUri,
    industryUri,
    daysUri,
    sizeUri,
    kindUri,
    employeesNumberUri,
    addressTypeUri,
    categoryUri,
    indicatorUri,
    landUseUri,
    propertyUseUri,
    typeUri,
    positionUri,
    contactTypeUri
  } = params
  const options = {}
  let parameters = {}

  if (routeName && routeName.includes('/contacts/search/')) {
    const contactsParams = computeCompaniesContacts(routeName)
    parameters = { ...contactsParams }
  }

  if (routeName && routeName.includes('{location_uri}-{location_id}')) {
    const jurisdictionId = jurisdictionUri.split('-').pop()
    const codes = {
      193: 'us', // USA
      32: 'ca', // Canada
      176: 'ch', // Switzerland
      191: 'ae' // United Arab Emirates
    }
    const hasCounties = codes[jurisdictionId]
    const code = codes[jurisdictionId]
    let parameter

    if (hasCounties) {
      const countiesIds = Object.entries(countryCodes)
        .filter(([childId, countryCode]) => countryCode === code)
        .map(([childId, countryCode]) => childId)
      parameter = countiesIds.join('|')
    } else parameter = jurisdictionId

    // TODO: Start of temp solution, while unokit unavailable
    const uri = jurisdictionUri.replace(`-${jurisdictionId}`, '')
    const jurisdiction = {
      id: jurisdictionId,
      uri,
      name: $util.convUriToName(uri)
    }

    // const [jurisdiction] = await $api('getLocations', {
    //   params: {
    //     id: jurisdictionId,
    //     arrays: 'translations|aliases'
    //   }
    // })
    //   .then((res) => res.data)
    //   .catch(() => {})
    //
    // end of temp solution

    let paramsKey
    if (routeName && routeName.includes('address-{location_uri}-{location_id}'))
      paramsKey = paramsKeys['address-{location_uri}-{location_id}']()
    else paramsKey = paramsKeys['{location_uri}-{location_id}']()

    parameters[paramsKey] = parameter
    options.jurisdiction = jurisdiction
  }
  if (routeName && routeName.includes('{industry_uri}-{industry_id}')) {
    const industryId = industryUri.split('-').pop()

    // TODO: Start of temp solution, while unokit unavailable
    const uri = industryUri.replace(`-${industryId}`, '')
    const industry = {
      id: industryId,
      uri,
      name: $util.convUriToName(uri)
    }

    // const [industry] = await $api('getIndustries', {
    //   params: {
    //     id: industryId,
    //     arrays: 'translations|aliases'
    //   }
    // })
    //   .then((res) => res.data)
    //   .catch(() => {})
    //
    // end of temp solution

    const paramsKey = paramsKeys['{industry_uri}-{industry_id}']()
    parameters[paramsKey] = industryId
    options.industry = industry
  }
  if (routeName && routeName.includes('{n}-days')) {
    const from = getFrom(daysUri)
    const paramsKey = paramsKeys['{n}-days']()
    parameters[paramsKey] = from
    options.days = { uri: daysUri, name: daysUri }
  }
  if (routeName && routeName.includes('{employees_number_uri}')) {
    const employeesNumbers = resFilters?.le_legal_entities?.employees_number
    const employeesNumber = employeesNumbers?.find(
      (a) => a.name.toLowerCase().replaceAll(' ', '-') === employeesNumberUri
    ) || { id: '', name: employeesNumberUri }

    const paramsKey = paramsKeys['{employees_number_uri}']()
    parameters[paramsKey] = employeesNumber.id
    options.employeesNumber = { ...employeesNumber, uri: employeesNumberUri }
  }
  if (routeName && routeName.includes('{address_type_uri}')) {
    const addressTypes = resFilters?.le_legal_entities?.address_types
    const addressType = addressTypes?.find(
      (a) => a.type.replaceAll('_', '-') === addressTypeUri
    ) || { id: '', name: '', uri: addressTypeUri }

    const paramsKey = paramsKeys['{address_type_uri}']()
    parameters[paramsKey] = addressType.id
    options.addressType = addressType
  }
  if (routeName && routeName.includes('{contact_type_uri}')) {
    const contactTypes = resFilters?.le_legal_entities?.contact_types
    const contactType = contactTypes?.find(
      (a) => a.type.replaceAll('_', '-') === contactTypeUri
    ) || { id: contactTypeUri, name: contactTypeUri, uri: contactTypeUri }

    const paramsKey = paramsKeys['{contact_type_uri}']()
    parameters[paramsKey] = contactType.id
    options.contactType = contactType
  }
  if (routeName && routeName.includes('{category_uri}-{category_id}')) {
    const id = categoryUri.split('-').pop()
    const uri = categoryUri.replace(`-${id}`, '')
    const category = { id, uri, name: $util.convUriToName(uri) }
    const paramsKey = paramsKeys['{category_uri}-{category_id}']()
    parameters[paramsKey] = id
    options.category = category
  }
  if (routeName && routeName.includes('{indicator_uri}')) {
    const uri = indicatorUri
    const indicatorType = uri.replaceAll('-', '_')
    const indicators = resFilters?.le_legal_entities?.indicator_types
    const indicator = indicators?.find((a) => a.type === indicatorType) || {
      uri,
      type: indicatorType
    }

    const paramsKey = paramsKeys['{indicator_uri}'](indicatorType)
    parameters[paramsKey] = 'empty'
    options.indicator = { indicator, name: $util.convUriToName(uri) }
  }
  if (routeName && routeName.includes('{size_uri}')) {
    const sizeName = $util.capitalize(sizeUri)
    const sizes = resFilters?.le_legal_entities?.types_by_size
    const size = sizes?.find((a) => a.name === sizeName) || {
      name: sizeName,
      uri: sizeUri
    }

    const paramsKey = paramsKeys['{size_uri}']()
    parameters[paramsKey] = size.id
    options.indicator = { size }
  }
  if (routeName && routeName.includes('{kind_uri}-{kind_id}')) {
    const id = kindUri.split('-').pop()
    const uri = kindUri.replace(`-${id}`, '')
    const kind = { id, uri, name: $util.convUriToName(uri) }
    const paramsKey = paramsKeys['{kind_uri}-{kind_id}']()
    parameters[paramsKey] = id
    options.kind = kind
  }
  if (routeName && routeName.includes('{land_use_uri}-{land_use_id}')) {
    const id = landUseUri.split('-').pop()
    const uri = landUseUri.replace(`-${id}`, '')
    const landUse = { id, uri, name: $util.convUriToName(uri) }
    const paramsKey = paramsKeys['{land_use_uri}-{land_use_id}']()
    parameters[paramsKey] = id
    options.landUse = landUse
  }
  if (routeName && routeName.includes('{property_use_uri}-{property_use_id}')) {
    const id = propertyUseUri.split('-').pop()
    const uri = propertyUseUri.replace(`-${id}`, '')
    const propertyUse = { id, uri, name: $util.convUriToName(uri) }
    const paramsKey = paramsKeys['{property_use_uri}-{property_use_id}']()
    parameters[paramsKey] = id
    options.propertyUse = propertyUse
  }
  if (routeName && routeName.includes('{type_uri}-{type_id}')) {
    const id = typeUri.split('-').pop()
    const uri = typeUri.replace(`-${id}`, '')
    const type = { id, uri, name: $util.convUriToName(uri) }
    const paramsKey = paramsKeys['{type_uri}-{type_id}']()
    parameters[paramsKey] = id
    options.type = type
  }
  if (routeName && routeName.includes('{position_uri}-{position_id}')) {
    const id = positionUri.split('-').pop()
    const uri = positionUri.replace(`-${id}`, '')
    const position = { id, uri, name: $util.convUriToName(uri) }
    const paramsKey = paramsKeys['{position_uri}-{position_id}']()
    parameters[paramsKey] = id
    options.position = position
  }

  return { parameters, searchOptions: options }
}

export default ({ routeName, entityType, params, resFilters, $api }) => {
  const paramsKeys = parametersKeys[entityType]
  return computeConfig(routeName, paramsKeys, { params, resFilters, $api })
}
