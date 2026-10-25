import util from '@/helpers/logic/util/util'

export default (headers, values) => {
  const identifiers = headers.filter((a) => a.includes('identifiers'))
  const result = {}

  if (identifiers.length) {
    const types = util.unique(identifiers.map((a) => a.split('=')[1]))
    result.identifiers = types.map((type) => {
      const headerId = identifiers.find((a) => a.includes(type))
      const value = values[headerId]
      return { type, identifier: value }
    })
  }

  return result
}
