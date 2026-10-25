import renderUtil from '@/helpers/logic/util/render'
export default (entityType, item, headerId, mode = 'render') => {
  const path = getPathToValue(entityType, headerId, mode)

  if (headerId.includes(':')) {
    // new render for accounting, real-estate etc.
    return computeNewPath(item, headerId)
  }

  // render for legal_entities & members
  if (headerId.includes('&')) {
    return null
    // TODO
    // return getValueFromConditions(item, path, id.split('&'))
  } else if (headerId.includes('=')) return getValueFromEqual(item, path, headerId.split('='))

  return renderUtil.getValueFromPath(item, path)
}

const computeNewPath = (item, headerId) => {
  const [valuePath, conditionsPath] = headerId.split(':')
  const hasAndCondition = headerId.includes('&')
  const hasOrCondition = headerId.includes('|')
  let value

  if (hasOrCondition) {
    const conditions = conditionsPath.split('|')
    for (const path of conditions) {
      if (!value) {
        const result = getNewPathFromEqual(item, path, path.split('='))
        if (result) value = renderUtil.getValueFromPath(result, valuePath)
      }
    }
  } else if (hasAndCondition) {
    const conditions = conditionsPath.split('&')
    let result = item

    for (const path of conditions) {
      result = getNewPathFromEqual(result, path, path.split('='))
    }

    value = renderUtil.getValueFromPath(result, valuePath)
  } else {
    const result = getNewPathFromEqual(item, conditionsPath, conditionsPath.split('='))
    value = renderUtil.getValueFromPath(result, valuePath)
  }

  return value
}
const getNewPathFromEqual = (item, path, [pathToEqual, equal]) => {
  const keys = pathToEqual.split('.')
  const lastIndex = keys.length - 1
  let result = item

  for (const [index, key] of keys.entries()) {
    if (result !== null) {
      if (index === lastIndex) {
        const computedEqual = isNaN(equal) ? equal : Number(equal)
        const found = result.find((a) => a[key] === computedEqual)
        return found || null
      }
      if (Array.isArray(result)) {
        const found = result.find((a) => a[key])
        result = found?.[key] || null
      } else result = result[key] || null
    }
  }

  return result
}
const getPathToValue = (entityType, id, mode) => {
  const otherEntityTypes = [
    'accounting',
    'facility',
    'permit',
    'inspection',
    'transaction',
    'violation',
    'mergers_and_acquisitions'
  ]

  if (otherEntityTypes.includes(entityType)) {
    if (id === 'legal_entities.statuses.status_name') return 'legal_entities.status_html'
  } else if (entityType === 'legal_entity') {
    if (id.includes('legal_entities.addresses.address_components.type')) return 'name'
    else if (id.includes('legal_entities.dates.type')) return 'date_full'
    else if (id.includes('legal_entities.indicators.type ')) return 'value'
    else if (id.includes('legal_entities.industries.industry_indicators.type'))
      return 'industry_name'
    else if (id.includes('legal_entities.specifications.type')) return 'value'
    else if (id.includes('contacts.type=')) return 'contact'
    // for members entity
    else if (id.includes('members.names.type=')) return 'name'

    if (mode === 'render') {
      if (id === 'legal_entities.registry_location_name') return 'jurisdiction_html'
      if (id === 'legal_entities.kind_name') return 'legal_entities.kind_html'
    }
  } else if (entityType === 'member') {
    if (id.includes('members.contacts.type=')) return 'name'
    if (id.includes('members.name')) return 'members.combinedNames'

    if (mode === 'render') {
      if (id === 'legal_entities.registry_location_name') return 'legal_entities.jurisdiction_html'
    }
  } else if (entityType === 'real_estate') {
    if (mode === 'render') {
      if (id === 'real_estate.real_estate.registry_location_name')
        return 'real_estate.real_estate.jurisdiction_html'
      if (id === 'real_estate.real_estate.categories.category_name')
        return 'real_estate.real_estate.category_html'
    }
  }
  return id
}
const getValueFromEqual = (item, value, [path, equal]) => {
  const keys = path.split('.')
  const lastIndex = keys.length - 1
  let result = item

  for (const [index, key] of keys.entries()) {
    if (result !== null) {
      if (index === lastIndex) {
        const found = result.find((a) => a[key] === equal)
        if (found?.[value]) {
          if (value.includes('identifiers')) return found.original_identifier
          if (value === 'date_full') return found[value].split(' ')[0]
          return found[value]
        }
        return null
      }
      if (Array.isArray(result)) {
        const found = result.find((a) => a[key])
        result = found?.[key] || null
      } else result = result[key] || null
    }
  }

  return result
}
