import util from '@/helpers/logic/util/util'

export default (headers, values) => {
  const result = {}
  const addresses = headers.filter((a) => a.includes('legal_entities.addresses'))
  const dates = headers.filter((a) => a.includes('legal_entities.dates'))
  const names = headers.filter((a) => a.includes('legal_entities.names'))

  if (addresses.length) result.addresses = getAddresses(addresses, values)
  if (dates.length) result.dates = getDates(dates, values)
  if (names.length || values['legal_entities.name']) result.names = getNames(names, values)

  const list = {
    status: 'legal_entities.status_name',
    jurisdiction: 'legal_entities.registry_location_name',
    size: 'legal_entities.types_by_size.type_by_size_name'
  }

  for (const key in list) {
    const headerId = list[key]
    const value = values[headerId]
    if (value) result[key] = value
  }
  return result
}

const getAddresses = (addresses, values) => {
  const types = util.unique(addresses.map((a) => a.split('&')[0].split('=')[1]))
  return types.map((type) => {
    const components = addresses
      .filter((a) => a.includes(type))
      .map((headerId) => {
        const value = values[headerId]
        return { name: value, type: headerId.split('&')[1].split('=')[1] }
      })
    return {
      type,
      components
    }
  })
}
const getDates = (dates, values) => {
  const types = util.unique(dates.map((a) => a.split('=')[1]))
  return types.map((type) => {
    const headerId = dates.find((a) => a.includes(type))
    const value = values[headerId]
    return {
      type,
      date_full: value
    }
  })
}
const getNames = (names, values) => {
  const types = util.unique(names.map((a) => a.split('=')[1]))
  const result = types.map((type) => {
    const headerId = names.find((a) => a.includes(type))
    const value = values[headerId]
    return {
      type,
      name: value
    }
  })
  if (values['legal_entities.name']) {
    result.push({
      type: 'legal_entity_legal_name',
      name: values['legal_entities.name']
    })
  }
  return result
}
