import util from '@/helpers/logic/util/util'

export default (filters) => {
  const { toDateString } = util
  const result = {}
  const endFromTo = { from: ':from', to: ':to' }

  for (const [param, value] of Object.entries(filters)) {
    const paramKey = param.split('[')[0]
    const parts = util.getFilterParamParts(param)
    const [, availability] = parts.find(([partKey]) => partKey === 'availability')
    const fromTo = parts.filter(([partKey]) => ['from', 'to'].includes(partKey))
    const joinedParts = parts
      .filter(([partKey]) => !['date_format', 'from', 'to'].includes(partKey))
      .map((a) => `[${a.join('%3D')}]`)
      .join('')

    if (param.includes('date_format=')) {
      // const start = param.indexOf('[availability=')
      // const parts = param.slice(start)
      const dateFormat = parts.find(([partKey]) => partKey === 'date_format')

      for (const [partKey, partValue] of fromTo) {
        const formatType = dateFormat[1]
        const key = `${paramKey}_${formatType}${joinedParts}${endFromTo[partKey]}`

        if (['is_known', 'is_unknown'].includes(availability)) result[key] = ''
        else if (![null, undefined, ''].includes(partValue))
          result[key] =
            formatType === 'dates_full'
              ? toDateString(partValue, true)
              : String(toDateString(partValue, true)).slice(0, 4) // Getting year from value
      }
    } else if (['[from=', '[to=]'].every((a) => param.includes(a))) {
      for (const [partKey, partValue] of fromTo) {
        const key = `${paramKey}${joinedParts}${endFromTo[partKey]}`

        if (['is_known', 'is_unknown'].includes(availability)) result[key] = ''
        else if (![null, undefined, ''].includes(partValue)) result[key] = partValue
      }
    } else if (Array.isArray(value)) result[param] = value.map((a) => a.id).join('|')
    else if (['is_known', 'is_unknown'].includes(availability)) result[param] = ''
    else result[param] = value

    // if (['is_known', 'is_unknown'].includes()) console.log()
  }

  return result
}
