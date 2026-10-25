import data from '~/config/filters/advanced/components/data'
import types from '~/config/filters/advanced/components/types'
import contacts from '~/config/filters/advanced/components/contacts'

export default function group_contacts(params = { id: '' }) {
  const { id } = params
  const idContacts = id ? `${id}_` : ''

  return {
    id: 'contacts',
    title: 'Contacts',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      contacts({ id }),
      data({ id: `${idContacts}contact` }),
      types({ id: `${idContacts}contact` })
    ]
  }
}

