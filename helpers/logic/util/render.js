export default {
  getValueFromStringPath(item, path) {
    if (!item || !path || typeof path !== 'string') {
      return ''
    }

    const strArray = path.replace(/\[|\]/g, '').split('.')
    let value = { ...item }

    for (const e of strArray) {
      if (!value[e]) {
        return ''
      }
      value = value[e]
    }

    return value
  },
  getValueFromPath(item, path) {
    const keys = path.split('.')
    let result = item

    for (const key of keys) {
      if (result !== null) {
        if (Array.isArray(result)) {
          const found = result.find((a) => a[key])
          result = found?.[key] || null
        } else result = [undefined, null, ''].includes(result[key]) ? null : result[key]
      }
    }
    return result
  },
  computeStatus(status) {
    if (!status) return
    const statusClass = status.status_id === 1 ? 'active' : 'inactive'
    return `<div class="status-chip ${statusClass}">${status.status_name}</div>`
  },
  newMethodForGetValue(item, path) {
    const [valuePath, conditionsPath] = path.split(':')
    const conditions = conditionsPath.split('&')
    let condition = item

    for (const path of conditions) {
      condition = this.getNewPathFromEqual(condition, path, path.split('='))
    }

    const value = this.getValueFromPath(condition, valuePath)
    return value
  },
  getNewPathFromEqual(item, path, [pathToEqual, equal]) {
    const keys = pathToEqual.split('.')
    const lastIndex = keys.length - 1
    let result = item

    for (const [index, key] of keys.entries()) {
      if (result !== null) {
        if (index === lastIndex) {
          const found = result.find((a) => a[key] === equal)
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
}
