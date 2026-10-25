import util from '@/helpers/logic/util/util'

export default (headers, values) => {
  const identifiers = headers.filter((a) => a.includes('identifiers'))
  let result = ''

  if (identifiers.length) {
    const types = util.unique(identifiers.map((a) => a.split('=')[1]))
    const data = types.map((type) => {
      const headerId = identifiers.find((a) => a.includes(type))
      const value = values[headerId]
      return `<identifier><type>${type}</type><identifier>${value}</identifier></identifier>`
    })
    result = `<identifiers>${data}</identifiers>`
  }

  return result
}
