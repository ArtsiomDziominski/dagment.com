import util from '@/helpers/logic/util/util'
import memberUtil from '@/helpers/logic/util/member'

export default (headers, values, entity) => {
  const members = entity.members || []
  const output = members.map((member) => {
    let result = ''
    const addresses = headers.filter((a) => a.includes('legal_entities.members.addresses'))
    const contacts = headers.filter((a) => a.includes('legal_entities.members.contacts'))

    if (addresses.length) result += `<addresses>${getAddresses(addresses, values)}</addresses>`
    if (contacts.length) result += `<contacts>${getContacts(contacts, values)}</contacts>`

    result += `<name>${memberUtil.getName(member)}</name>`

    return `<member>${result}</member>`
  })

  return `<members>${output}</members>`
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
      .map((a) => `<component><type>${a.type}</type><name>${a.name}</name></component>`)
    return `<address><type>${type}</type><components>${components}</components></address>`
  })
}
const getContacts = (contacts, values) => {
  const types = util.unique(contacts.map((a) => a.split('=')[1]))
  return types.map((type) => {
    const headerId = contacts.find((a) => a.includes(type))
    const value = values[headerId]
    return `<contact><type>${type}</type><contact>${value}</contact></contact>`
  })
}
