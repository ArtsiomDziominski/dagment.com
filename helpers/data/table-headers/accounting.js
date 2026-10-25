export default {
  // TODO: description not completed
  Revenue: 'value:accounting.accounting_lines.accounting_line_id=3',
  Profit: 'value:accounting.accounting_lines.accounting_line_id=4',
  Currency: 'accounting.currency_name',
  'Report year': 'date_year:accounting.dates.type=report_actual',
  'Company registration date': 'legal_entities.dates.date_full',
  'Company employees': 'legal_entities.employees_number.employees_number_name',
  'Company primary industry': 'legal_entities.industries.industry_name',
  'Company jurisdiction': 'legal_entities.registry_location_name',
  'Company legal name': 'legal_entities.name',
  'Company size': 'legal_entities.types_by_size.type_by_size_name',
  'Company status': 'legal_entities.statuses.status_name'
}
