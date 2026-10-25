export const computeValue = (entity, header, type = 'table') => {
  const { legal_entities, jurisdiction_html, jurisdiction_text } = entity

  if (header === 'Jurisdiction') {
    if (type === 'table') return jurisdiction_html
    else if (type === 'download') return jurisdiction_text
  } else if (header === 'Status' && legal_entities.status_html) {
    if (type === 'table') return legal_entities.status_html
    else if (type === 'download') return legal_entities.status_text
  } else if (header === 'Entity type') return legal_entities.type_name || ''
  else if (header === 'Registration date') {
    const date = legal_entities.dates?.find((a) => a.type === 'legal_entity_registration_actual')
    if (date) return date.date_full
  } else if (header === 'Employees')
    return legal_entities.employees_number?.[0]?.employees_number_uri || ''
  else if (header === 'Size') {
    const size = legal_entities.types_by_size?.find((a) => a.type_by_size_name)
    if (size) return size.type_by_size_name
  } else if (header === 'Authorized capital') return ''
  else if (header === 'Paid-up capital') return ''
  else if (header === 'Par value') return ''

  return ''
}
