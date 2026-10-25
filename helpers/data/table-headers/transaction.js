export default {
  // TODO: description not completed
  'Total amount': 'value:transactions.amounts.type=amount_total',
  'Payment amount': 'value:transactions.amounts.type=payment_total',
  'Discount amount': 'value:transactions.amounts.type=discount_total',
  'Invoice amount': 'value:transactions.amounts.type=invoice_total',
  Description: 'value:transactions.transaction_data.type=description',
  'Payment date': 'date_full:transactions.dates.type=payment_actual',
  'Transaction date': 'date_full:transactions.dates.type=transaction_actual',
  'Contract start date': 'date_full:transactions.dates.type=contract_start_actual',
  'Contract end date': 'date_full:transactions.dates.type=contract_end_actual',
  Type: 'transactions.type_name',
  'Products / Services': 'transactions.products_and_services.product_name',
  Purpose: 'transactions.purposes.purpose_name',
  Customer: 'transactions.authority_name',
  'Company registration date': 'legal_entities.dates.date_full',
  'Company employees': 'legal_entities.employees_number.employees_number_name',
  'Company primary industry': 'legal_entities.industries.industry_name',
  'Company jurisdiction': 'legal_entities.registry_location_name',
  'Company legal name': 'legal_entities.name',
  'Company size': 'legal_entities.types_by_size.type_by_size_name',
  'Company status': 'legal_entities.statuses.status_name'
}
