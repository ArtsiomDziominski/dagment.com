import BasicData from './legal-entity/basic-data'
import Capital from './legal-entity/capital'
import Contacts from './legal-entity/contacts'
import Members from './legal-entity/members'
import Identifiers from './legal-entity/identifiers'

import util from '@/helpers/logic/util/util'

const configs = {
  'Basic data': BasicData,
  Capital,
  Contacts,
  Members,
  Identifiers
}

export default (configName, filters) => {
  const config = configs[configName]

  if (config.flat) {
    const { key, available } = config
    const filtersItems = filters[key]
    return getColumnsFromFlatConfig(filtersItems, available)
  }

  const sections = {}
  const sectionsList = Object.entries(config)

  for (const [name, { key, available }] of sectionsList) {
    const filtersItems = filters[key] || []
    const items = filtersItems.map((a) => {
      if (name === 'Address types') {
        const addressTypeName = util.capitalize(a.name)
        if (addressTypeName === 'Parent company')
          return { ...a, name: `${addressTypeName} jurisdiction` }
        else return { ...a, name: `${addressTypeName} address` }
      }
      return a
    })

    let columns
    if (available) {
      const lowerCaseAvailable = available.map((a) => a.toLowerCase())
      // MAY HAVE TYPE OR ID
      columns = items.filter((a) => lowerCaseAvailable.includes(a.name.toLowerCase()))
    } else columns = items
    sections[name] = columns.map(({ id, type, name }) => (id ? { id, name } : { type, name }))
  }

  return sections
}

const getColumnsFromFlatConfig = (items = [], available) => {
  let columns
  if (available) {
    const lowerCaseAvailable = available.map((a) => a.toLowerCase())
    columns = items.filter((a) => lowerCaseAvailable.includes(a.name.toLowerCase()))
  } else columns = items
  return columns.map(({ id, type, name }) => (id ? { id, name } : { type, name }))
}
