import dates from '~/config/filters/advanced/components/dates'
import positions from '~/config/filters/advanced/components/positions'

export default function group_identifiers(payload = { id: '' }) {
  const  { id } = payload
  const idIdentifiers = id ? `${id}_` : ''

  return {
    id: 'position',
    title: 'Positions',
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
      dates({ id: `${idIdentifiers}_position` }),
      positions({ id })
    ]
  }
}
