// prettier-ignore
export default {
  // TODO: description not completed
  'Type': 'facilities.types.facility_type_name',
  'Facility number': 'original_identifier:facilities.identifiers.type=facility_identification_number',
  'Locality name': 'name:facilities.addresses.type=physical&address_components.type=locality_name',
  'County name': 'name:facilities.addresses.type=physical&address_components.type=county_name',
  'State code': 'name:facilities.addresses.type=physical&address_components.type=state_code',
  'Post code': 'name:facilities.addresses.type=physical&address_components.type=post_code',
  'Company employees': 'legal_entities.employees_number.employees_number_name',
  'Company primary industry': 'legal_entities.industries.industry_name',
  'Company jurisdiction': 'legal_entities.registry_location_name',
  'Company legal name': 'legal_entities.name',
  'Company size': 'legal_entities.types_by_size.type_by_size_name',
  'Company status': 'legal_entities.statuses.status_name'
}
