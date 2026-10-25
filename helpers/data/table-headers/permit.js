export default {
  // TODO: description not completed
  'Application date': 'date_full:permits.dates.type=permit_application_actual',
  'Cancellation date': 'date_full:permits.dates.type=permit_application_actual',
  'Effective date': 'date_full:permits.dates.type=permit_effective_actual',
  'Expiration date': 'date_full:permits.dates.type=transaction_actual',
  'Renewal date': 'date_full:permits.dates.type=permit_renewal_actual',
  'Work start date': 'date_full:permits.dates.type=work_start_actual',
  'Work end date': 'date_full:permits.dates.type=work_end_actual',
  Authority: 'permits.authority_name',
  Purpose: 'permits.products_and_services.product_name',
  Description: 'value:permits.permit_data.type=description',
  Type: 'permits.type_name',
  Status: 'permits.statuses.status_name',
  'Company registration date': 'legal_entities.dates.date_full',
  'Company employees': 'legal_entities.employees_number.employees_number_name',
  'Company primary industry': 'legal_entities.industries.industry_name',
  'Company jurisdiction': 'legal_entities.registry_location_name',
  'Company legal name': 'legal_entities.name',
  'Company size': 'legal_entities.types_by_size.type_by_size_name',
  'Company status': 'legal_entities.statuses.status_name'
}
