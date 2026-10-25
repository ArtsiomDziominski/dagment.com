import getColumns from './columns/get-columns'

import BasicData from './sections/legal-entity/basic-data'
import Capital from './sections/legal-entity/capital'
import Contacts from './sections/legal-entity/contacts'
import Members from './sections/legal-entity/members'
import Identifiers from './sections/legal-entity/identifiers'

import util from '@/helpers/logic/util/util'

const configs = {
  'Basic data': BasicData,
  Capital,
  Contacts,
  Members,
  Identifiers
}

export default (entityType, sectionName, filters) => {
  const config = configs[sectionName]
  const columns = getColumns(sectionName, filters)

  if (!Array.isArray(columns)) {
    for (const key in columns) {
      util.sortByName(columns[key])
    }
  }

  const output = config(columns)
  return output
}
