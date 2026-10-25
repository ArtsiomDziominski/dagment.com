import util from '@/helpers/logic/util/util'

export default (headers, values) => {
  const contacts = headers.filter((a) => a.includes('contacts'))
  let result = ''

  if (contacts.length) {
    const types = util.unique(contacts.map((a) => a.split('=')[1]))
    const data = types.map((type) => {
      const headerId = contacts.find((a) => a.includes(type))
      const value = values[headerId]
      return `<contact><type>${type}</type><contact>${value}</contact></contact>`
    })
    result = `<contacts>${data}</contacts>`
  }

  return result
}
