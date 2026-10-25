// import util from '@/helpers/logic/util/util'

// May have one of two types 'render'/'download'
export default (items, headers, type = 'render') => {
  return items.map((item) => headers.map((header) => render(item, header, type)))
}

export const render = (item, headerId, type) => {
  const types = {
    directPath: getValueFromDirectPath,
    object: getValueFromObject
  }
  const ids = headerId.includes('|') ? headerId.split('|') : [headerId]
  let result = null

  for (const id of ids) {
    if (result) break

    if (id.includes('&')) {
      const arr = id.split('&')
      // const temp = []
      for (const id of arr) {
        const type = getHeaderType(id)
        // temp.push(types[type](item, headerId))
        result = types[type](item, id)
      }
      // const [value, boolean] = temp
      // result = boolean ? value : null
    } else {
      const type = getHeaderType(id)
      result = types[type](item, id)
    }
  }

  if (result) result = computeValue(result, headerId, item, type)

  return result
}

const getValueFromDirectPath = (item, headerId) => {
  if (headerId === './') return item

  const keys = headerId.split('.')
  let result = item

  for (const key of keys) {
    if (result !== null) {
      if (Array.isArray(result)) result = result.find((a) => a[key])?.[key] || null
      else result = result[key] || null
      if (['created_at'].includes(key)) {
        const [date] = result.split(' ')
        result = date
      }
    }
  }

  return result
}

const getValueFromObject = (item, headerId) => {
  const [path, value] = headerId.split('=')
  const keys = path.split('.')
  // if (keys.length === 1) {
  //   return item[path] === value
  // }
  const key = keys.pop()
  const arr = getValueFromDirectPath(item, keys.join('.'))

  if (Array.isArray(arr)) return arr.find((a) => a[key] === value) || null

  return null
}

const getHeaderType = (id) => {
  if (id.includes('=')) return 'object'
  return 'directPath'
}
const computeValue = (value, path, item, type) => {
  if (path.includes('dates.type=')) return value.date_full?.split(' ')[0]
  if (path === 'legal_entities.registry_location_name') {
    if (type === 'render') return item.jurisdiction_html
    else if (type === 'download') return item.jurisdiction_text
  }
  if (value.name) return value.name
  if (path.includes('identifiers')) return value.original_identifier
  return value
}
