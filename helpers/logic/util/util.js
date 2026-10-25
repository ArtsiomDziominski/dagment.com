export default {
  getFilterParamParts(param) {
    return param
      .split('[')
      .filter((a) => a.includes(']'))
      .map((a) => a.replace(']', '').split('%3D'))
  },
  replaceDash(string) {
    const regex = new RegExp('-', 'gi')
    return string.replace(regex, ' ')
  },
  isDeepEqual(obj1, obj2) {
    const objKeys1 = Object.keys(obj1)
    const objKeys2 = Object.keys(obj2)

    if (objKeys1.length !== objKeys2.length) {
      return false
    }

    for (const key of objKeys1) {
      const val1 = obj1[key]
      const val2 = obj2[key]

      if (val1 !== val2) {
        return false
      }
    }
    return true
  },
  encodeParams(params) {
    return Object.fromEntries(
      Object.entries({ ...params }).map(([key, value]) => [key.replace(/=/g, '%3D'), value])
    )
  },
  formatString(data, delimiter = ',', step = 3) {
    const string = String(data)
    const regexp = new RegExp(`\\B(?=(\\d{${step}})+(?!\\d))`, 'g')
    return string.replace(regexp, delimiter)
  },
  convUriToName(string) {
    return this.capitalize(string.replaceAll('-', ' '))
  },
  capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
  },
  unique(array = []) {
    return array.filter((v, i, a) => a.indexOf(v) === i)
  },
  getUniqueBy: (array, key) => Array.from(new Map(array.map((item) => [item[key], item])).values()),
  getSafe(fn) {
    try {
      return fn()
    } catch (e) {
      return undefined
    }
  },
  scrollTo(type, elem) {
    const height = elem.$el.offsetTop
    window.scrollTo({
      [type]: height,
      behavior: 'smooth'
    })
  },
  getDate(array, key, type, toDate = false) {
    if (array) {
      if (toDate) return this.toDateString(array.find((elem) => elem.type === type)[key]) || ''
      else return array.find((elem) => elem.type === type)[key] || ''
    }
    return ''
  },
  toDateString(date, withoutReplace = false) {
    if (!date) return ''
    const d = withoutReplace ? new Date(date) : new Date(date.replace(/\s/, 'T'))
    const month = ('0' + (d.getMonth() + 1)).slice(-2)
    const day = ('0' + d.getDate()).slice(-2)
    const year = d.getFullYear()
    return [year, month, day].join('-')
  },
  convString(string, join = false) {
    if (!string) return ''
    const stringArr = string.split(/[-_\s]+/)
    const convArr = stringArr.map((elem) => {
      return elem.charAt(0).toUpperCase() + elem.slice(1)
    })
    return join ? convArr.join('') : convArr.join(' ')
  },
  debounce(func, timeout) {
    let timer
    return function (...args) {
      clearTimeout(timer)
      timer = setTimeout(() => {
        func.apply(this, args)
      }, timeout)
    }
  },
  cutOffExcess(string) {
    return string
      ? string.replace(
          /_current|_previous|_actual|_estimated|Current|Previous|Actual|Estimated/gi,
          ''
        )
      : ''
  },
  getMatchingValue(item, key, store = [], customKey = '') {
    if (!item) return ''

    if (item[key]) {
      const find = store.find((e) => String(e.id) === String(item[key]))

      if (find) {
        if (customKey) return find[customKey] || ''
        return find.name
      }
    }

    return customKey ? '' : item.name || item.code
  },
  async recurseGetAllLocations(item, array, store) {
    return await store
      .dispatch('requests/getLocations', {
        params: {
          id: item.parent_locations[0].id,
          arrays: 'parent_locations|translations|aliases'
        }
      })
      .then(async (res) => {
        array.unshift(res[0])
        if (res[0].parent_locations && res[0].parent_locations.length) {
          await this.getAllLocations(res[0], array, store)
        }
      })
      .catch(() => {})
  },
  convToUrl(string, delimiter = '') {
    return (
      string
        .replace(/\./g, '')
        .replace(/[\W_]+/g, delimiter)
        .toLowerCase() || delimiter
    )
  },
  getValuesByKey(theObject, key) {
    const array = []

    const recurse = (theObject, key, array) => {
      let result = null
      if (Array.isArray(theObject)) {
        for (let i = 0; i < theObject.length; i++) {
          result = recurse(theObject[i], key, array)
          if (result) {
            array.push(result)
            return
          }
        }
      } else {
        for (const prop in theObject) {
          if (prop === key) {
            result = theObject[prop] || null
            if (result) {
              return result
            }
          }
          if (typeof theObject[prop] === 'object') {
            result = recurse(theObject[prop], key, array)
            if (result) {
              array.push(result)
              return
            }
          }
        }
      }
      return result
    }
    recurse(theObject, key, array)

    return array
  },
  getStringBetweenStrings(string, start, end) {
    const startIndex = string.indexOf(start)
    const endIndex = string.indexOf(end)
    const startLength = start.length
    return string.substring(startIndex + startLength, endIndex)
  },
  sortByName(array) {
    array.sort((a, b) => {
      if (a.name < b.name) return -1
      if (a.name > b.name) return 1
      return 0
    })
  },
  sortByKey(array, key, order = 'asc') {
    const orders = { asc: [-1, 1], desc: [1, -1] }
    const [first, second] = orders[order]
    array.sort((a, b) => {
      if (a[key] < b[key]) return first
      if (a[key] > b[key]) return second
      return 0
    })
  },
  convNameToUri(name) {
    return name?.toLowerCase().replace(/\s/gi, '-') || ''
  },
  convKeyToName(uri = '') {
    return this.capitalize(uri).replaceAll('_', ' ')
  },
  convNameToKey(name = '') {
    return name.trim().toLowerCase().replaceAll(' ', '_')
  }
}
