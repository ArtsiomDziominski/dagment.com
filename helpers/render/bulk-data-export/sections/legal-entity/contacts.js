export default (columns) => {
  const output = {}
  for (const column of columns) {
    output[column.name] = `legal_entities.contacts.type=${column.type}`
  }
  return output
}
