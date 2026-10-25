import util from '@/helpers/logic/util/util'

export default (string) => {
  if (string.includes('<code>')) return parse(string)
  return string
}

const parse = (string) => {
  let result = ''
  let current = string
  let continueLoop = true

  while (continueLoop) {
    const start = current.indexOf('<code>')
    const end = current.indexOf('</code>')
    const beforeCode = current.slice(0, start)
    const afterCode = current.slice(end + 7)
    const code = util.getStringBetweenStrings(current, '<code>', '</code>')
    let codeString

    if (code.includes('{') && code.includes('}')) {
      codeString = computeCode(code)
    } else {
      codeString = `<code>${code}</code>`
    }
    current = afterCode
    result += `${beforeCode}${codeString}`

    if (!current.includes('<code>')) {
      result += afterCode
      continueLoop = false
    }
  }

  return result
}
const computeCode = (code) => {
  const json = JSON.parse(code)
  const computedJson = traverseData(json)
  return `<code>${computedJson}</code>`
}
const traverseData = (data) => {
  const level = 0
  let result = ''
  if (Array.isArray(data)) result += parseArray(data, level)
  else if (typeof data === 'object')
    result += `
    <ul class="pl-0">
      <li class="pl-0">{</li>
      ${parseObject(data, level)}
      <li class="pl-0">}</li>
    </ul>
  `
  return result
}
const parseArray = (data, level) => {
  let result = ''
  const lastIndex = data.length - 1
  for (const [index, item] of data.entries()) {
    if (typeof item === 'object')
      result += `
        <li class="pl-0 clickable large">{</li>
        <ul class="pl-0">
          ${parseObject(item, level + 1)}
          </ul>
        <li class="pl-0">}`
    if (index !== lastIndex) result += ','
    result += '</li>'
  }

  return result
}
const parseObject = (data, level) => {
  let result = ''

  const keys = Object.keys(data)
  const lastKey = keys[keys.length - 1]

  for (const key in data) {
    const value = data[key]
    result += `<li>`

    let classes = 'json-key'
    if (typeof value === 'object') classes += ' clickable'

    result += `"<span class='${classes}'>${key}</span>": `

    if (Array.isArray(value)) {
      result += '['
      result += `
          <ul>
            ${parseArray(value, level + 1)}
          </ul>
      `
      result += `]`
      if (key !== lastKey) result += ','
      result += '</li>'
    } else if (typeof value === 'object') {
      result += `
        {
          <ul>
            ${parseObject(value, level + 1)}
            </ul>
          <li>}</li>
      `
      if (key !== lastKey) result += ','
      result += '</li>'
    } else if (isPrimitiveValue(value)) {
      result += setClass(value)
      if (key !== lastKey) result += ','
      result += '</li>'
    }
  }

  return result
}
const isPrimitiveValue = (value) =>
  ['string', 'number', 'boolean'].includes(typeof value) || value === null
const setClass = (value) => {
  if (typeof value === 'string') return `"<span class='json-string'>${value}</span>"`
  else if (typeof value === 'number') return `<span class='json-number'>${value}</span>`
  else if (typeof value === 'boolean') return `<span class='json-boolean'>${value}</span>`
  else if (value === null) return `<span class='json-null'>${value}</span>`
  return value
}
