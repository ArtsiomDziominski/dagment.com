import { computeValue } from './compute-value'
export const computeComparison = (profiles, headers) => {
  const names = ['']
  for (const entity of profiles) {
    names.push(`<div class="fw-700">${entity.legal_entities.name}</div>`)
  }

  const menu = computeHeaders(headers)
  const output = [names]

  for (const name in menu) {
    const menuHeaders = menu[name]
    if (menuHeaders.length) {
      output.push(name)
      for (const { name: header } of menuHeaders) {
        const row = profiles.map((row) => computeValue(row, header))
        row.unshift(header)
        output.push(row)
      }
    }
  }

  return output
}

const computeHeaders = (headers) => {
  const order = { 'Basic data': null, Accounting: null, Assets: null, Capital: null }
  for (const key in order) {
    order[key] = headers.filter((a) => a.key === key)
  }
  return order
}
