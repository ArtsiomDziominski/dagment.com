import authority_locations from '~/config/filters/advanced/components/authority_locations'
import authorities from '~/config/filters/advanced/components/authorities'

export default function group_authorities(params = { id: '' }) {
  const { id } = params

  return {
    id: 'authorities',
    title: 'Authorities',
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
      authorities({ id }),
      authority_locations({ id })
    ]
  }
}

