import util from '@/helpers/logic/util/util'
import memberUtil from '@/helpers/logic/util/member'

export default (headers, values, entity) => {
  const members = entity.members || []
  const output = members.map((member) => {
    const result = {}
    result.name = memberUtil.getName(member)
    const addresses = headers.filter((a) => a.includes('legal_entities.members.addresses'))
    const contacts = headers.filter((a) => a.includes('legal_entities.members.contacts'))

    if (addresses.length) result.addresses = getAddresses(addresses, values)
    if (contacts.length) result.contacts = getContacts(contacts, values)

    return result
  })

  return { members: output }
}

const getAddresses = (addresses, values) => {
  const types = util.unique(addresses.map((a) => a.split('&')[0].split('=')[1]))
  return types.map((type) => {
    const components = addresses
      .filter((a) => a.includes(type))
      .map((headerId) => {
        const value = values[headerId]
        return { name: value, type: headerId.split('&')[1].split('=')[1] }
      })
    return {
      type,
      components
    }
  })
}
const getContacts = (contacts, values) => {
  const types = util.unique(contacts.map((a) => a.split('=')[1]))
  return types.map((type) => {
    const headerId = contacts.find((a) => a.includes(type))
    const value = values[headerId]
    return { type, contact: value }
  })
}
