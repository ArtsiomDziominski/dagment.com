export default ({ headersNames, computedEntities }, options) => {
  const { separator } = options
  const rows = computedEntities.map((item) =>
    item.map((a) => `"${String(a).replace(/"/g, '""')}"`).join(separator)
  )
  return headersNames.join(separator) + '\n' + rows.join('\n')
}
