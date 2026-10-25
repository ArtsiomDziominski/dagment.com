import util from '@/helpers/logic/util/util'

export default (headers, values) => {
  const contacts = headers.filter((a) => a.includes('legal_entities.contacts'))
  const result = {}

  if (contacts.length) {
    const types = util.unique(contacts.map((a) => a.split('=')[1]))
    result.contacts = types.map((type) => {
      const headerId = contacts.find((a) => a.includes(type))
      const value = values[headerId]
      return { type, contact: value }
    })
  }

  return result
}
