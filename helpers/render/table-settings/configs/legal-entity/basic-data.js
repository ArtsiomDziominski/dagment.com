export default () => ({
  Addresses: computeAddresses(),
  Dates: {
    Accounts: 'legal_entities.dates.type=accounts_actual',
    'Annual report': 'legal_entities.dates.type=annual_report_actual',
    Cancellation: 'legal_entities.dates.type=legal_entity_cancellation_actual',
    Conversion: 'legal_entities.dates.type=legal_entity_conversion_actual',
    Dissolution: 'legal_entities.dates.type=legal_entity_dissolution_actual',
    Effective: 'legal_entities.dates.type=legal_entity_effective_actual',
    Expiration: 'legal_entities.dates.type=legal_entity_expiration_actual',
    Registration: 'legal_entities.dates.type=legal_entity_registration_actual',
    Termination: 'legal_entities.dates.type=legal_entity_termination_actual'
  },
  Employees: {
    Employees: 'legal_entities.employees_number.employees_number_name'
  },
  Features: {
    'Administrative actions good standing':
      'legal_entities.indicators.type=administrative_actions_good_standing',
    'Annual report good standing': 'legal_entities.indicators.type=annual_report_good_standing',
    Converted: 'legal_entities.indicators.type=converted_legal_entity',
    Bankrupt: 'legal_entities.indicators.type=is_bankrupt',
    'Owned by LGBTQI': 'legal_entities.indicators.type=is_owned_by_lgbtqi',
    'Owned by minority': 'legal_entities.indicators.type=is_owned_by_minority',
    'Owned by individual with disability':
      'legal_entities.indicators.type=is_owned_by_individual_with_disability',
    'Owned by veteran': 'legal_entities.indicators.type=is_owned_by_veteran',
    'Owned by woman': 'legal_entities.indicators.type=is_owned_by_woman',
    'VAT payer': 'legal_entities.indicators.type=is_vat_payer',
    'Registered agent good standing':
      'legal_entities.indicators.type=registered_agent_good_standing',
    'Subsidiary of foreign legal entity':
      'legal_entities.indicators.type=subsidiary_of_foreign_legal_entity'
  },
  Industries: {
    Licensed:
      'legal_entities.industries.industry_indicators.type=is_licensed&legal_entities.industries.industry_indicators.value=true',
    Primary: 'legal_entities.primaryIndustry.industry_name',
    // 'legal_entities.industries.industry_indicators.type=is_primary&legal_entities.industries.industry_indicators.value=true',
    Secondary:
      'legal_entities.industries.industry_indicators.type=is_secondary&legal_entities.industries.industry_indicators.value=true',
    Unlicensed:
      'legal_entities.industries.industry_indicators.type=is_unlicensed&legal_entities.industries.industry_indicators.value=true'
  },
  Jurisdiction: {
    Jurisdiction: 'legal_entities.registry_location_name'
  },
  Names: {
    'Legal name': 'legal_entities.name',
    'Legal name (clean)': 'legal_entities.names.type=legal_entity_legal_name_clean',
    'Trade name': 'legal_entities.names.type=legal_entity_trade_name'
  },
  Size: {
    Size: 'legal_entities.types_by_size.type_by_size_name'
  },
  Specifications: {
    'Designated partners': 'legal_entities.specifications.type=designated_partners_total',
    Members: 'legal_entities.specifications.type=members_total',
    Officers: 'legal_entities.specifications.type=officers_total',
    'General partners': 'legal_entities.specifications.type=partners_general_total',
    'Limited partners': 'legal_entities.specifications.type=partners_limited_total',
    Partners: 'legal_entities.specifications.type=partners_total'
  },
  Status: {
    Status: 'legal_entities.statuses.status_name'
  },
  Types: {
    Kind: 'legal_entities.kind_name',
    'Limited / Unlimited': 'legal_entities.private_company_type_name',
    'Non-profit': 'legal_entities.nonprofit_type_name',
    'Public / Private': 'legal_entities.public_type_name',
    Subtype: 'legal_entities.subtype_name',
    Type: 'legal_entities.type_name'
  }
})

const computeAddresses = () => {
  const types = {
    'Headquarter address': 'legal_entities.addresses.type=headquarter',
    'Parent company jurisdiction': {
      'Country code':
        'legal_entities.addresses.type=parent_company&legal_entities.addresses.address_components.type=country_code',
      'Country name':
        'legal_entities.addresses.type=parent_company&legal_entities.addresses.address_components.type=country_name',
      'State code':
        'legal_entities.addresses.type=parent_company&legal_entities.addresses.address_components.type=state_code',
      'State name':
        'legal_entities.addresses.type=parent_company&legal_entities.addresses.address_components.type=state_name'
    },
    'Physical address': 'legal_entities.addresses.type=physical',
    'Postal address': 'legal_entities.addresses.type=postal',
    'Principal activity address': 'legal_entities.addresses.type=principal_activity',
    'Registered address': 'legal_entities.addresses.type=registered'
  }
  const addressComponents = {
    'Address line 1': 'legal_entities.addresses.address_components.type=address_line_1',
    'Address line 2': 'legal_entities.addresses.address_components.type=address_line_2',
    'Address line 3': 'legal_entities.addresses.address_components.type=address_line_3',
    'Address line 4': 'legal_entities.addresses.address_components.type=address_line_4',
    'Block name': 'legal_entities.addresses.address_components.type=block_name',
    'Block number': 'legal_entities.addresses.address_components.type=block_number',
    'Building number': 'legal_entities.addresses.address_components.type=building_number',
    'City district name': 'legal_entities.addresses.address_components.type=city_district_name',
    'Complete address': 'legal_entities.addresses.address_components.type=complete_address',
    'Constituent country name':
      'legal_entities.addresses.address_components.type=constituent_country_name',
    'Country code': 'legal_entities.addresses.address_components.type=country_code',
    'Country name': 'legal_entities.addresses.address_components.type=country_name',
    'County name': 'legal_entities.addresses.address_components.type=county_name',
    'Entrance number': 'legal_entities.addresses.address_components.type=entrance_number',
    'Floor number': 'legal_entities.addresses.address_components.type=floor_number',
    'House name': 'legal_entities.addresses.address_components.type=house_name',
    'House number': 'legal_entities.addresses.address_components.type=house_number',
    'Locality name': 'legal_entities.addresses.address_components.type=locality_name',
    'Post code': 'legal_entities.addresses.address_components.type=post_code',
    'Room number': 'legal_entities.addresses.address_components.type=room_number',
    'State code': 'legal_entities.addresses.address_components.type=state_code',
    'State name': 'legal_entities.addresses.address_components.type=state_name',
    'Street name': 'legal_entities.addresses.address_components.type=street_name',
    'Street type': 'legal_entities.addresses.address_components.type=street_type'
  }
  const output = {}

  for (const type in types) {
    const value = types[type]

    if (type === 'Parent company jurisdiction') {
      output[type] = { ...value }
    } else {
      const addressObject = {}
      for (const addressComponent in addressComponents) {
        addressObject[addressComponent] = `${value}&${addressComponents[addressComponent]}`
      }
      output[type] = addressObject
    }
  }

  return output
}
