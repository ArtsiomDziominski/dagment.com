import district from '~/config/filters/advanced/components/district'
import district_types from '~/config/filters/advanced/components/district_types'

export default function group_districts(params = { id: '' }) {
  const { id } = params
  const idDistricts = id ? `${id}_` : ''

  return {
    id: 'group_districts',
    title: 'Districts',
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
      district({ id: idDistricts }),
      district_types({ id: idDistricts })
    ]
  }
}

