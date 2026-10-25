// prettier-ignore
export default {
  // TODO: description not completed
  'Violation date': 'date_full:inspections_and_violations.dates.type=violation_actual',
  'Correction date': 'date_full:inspections_and_violations.dates.type=violation_correction_actual',
  'Correction due date': 'date_full:inspections_and_violations.dates.type=violation_correction_due_actual',
  Fine: 'value:inspections_and_violations.amounts.type=fine_current_total',
  'Fine paid': 'value:inspections_and_violations.amounts.type=fine_paid_total',
  'Violation number': 'original_identifier:inspections_and_violations.identifiers.type=violation_number',
  'Law': 'inspections_and_violations.broken_laws.law_name',
  'Violation level': 'inspections_and_violations.violation_levels.violation_level_name',
  'Violation type': 'inspections_and_violations.violation_types.violation_type_name',
  'Inspector': 'inspections_and_violations.authority_name',
  'Company employees': 'legal_entities.employees_number.employees_number_name',
  'Company primary industry': 'legal_entities.industries.industry_name',
  'Company jurisdiction': 'legal_entities.registry_location_name',
  'Company legal name': 'legal_entities.name',
  'Company size': 'legal_entities.types_by_size.type_by_size_name',
  'Company status': 'legal_entities.statuses.status_name'
}
