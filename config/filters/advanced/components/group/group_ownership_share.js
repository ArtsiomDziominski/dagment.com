import ownership_share from '~/config/filters/advanced/components/ownership_share'
import dates from '~/config/filters/advanced/components/dates'
import measures from '~/config/filters/advanced/components/measures'
import types from '~/config/filters/advanced/components/types'

export default function group_ownership_share(params = { id: '' }) {
  const { id } = params
  const idOwnershipShare = id ? `${id}_` : ''

  return {
    id: `${idOwnershipShare}ownership_share`,
    title: 'Ownership share',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability'],
    children: [
      dates({ id: 'ownership_share' }),
      measures({ id: 'ownership_share' }),
      ownership_share(),
      types({ id: 'ownership_share' })
    ]
  }
}
