export default ({ headersNames, computedEntities }) => [
  headersNames.map((a) => ({ value: a, type: 'string' })),
  ...computedEntities.map((a) => a.map((b) => ({ value: b, type: 'string' })))
]
