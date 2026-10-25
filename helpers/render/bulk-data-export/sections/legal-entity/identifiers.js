export default (columns) => {
  const output = {}
  for (const column of columns) {
    output[column.name] = `identifiers.type=${column.type}`
  }
  // TODO: Hardcode while no data for this section from filters
  output['Company number'] = 'identifiers.type=legal_entity_company_number'
  return output
}
