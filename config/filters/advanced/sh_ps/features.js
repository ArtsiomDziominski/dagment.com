import features from '~/config/filters/advanced/components/features'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import indicator_types from '~/config/filters/advanced/components/indicator_types'

export default function featuresCategory(params = { id: '' }) {
  const { id } = params
  const idFeatures = id ? `${id}_` : ''

  return {
    id: 'features',
    title: 'Features',
    icon: '',
    tooltip: 'Filter transactions by features',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      data({ id: `${idFeatures}indicator` }),
      dates({ id: `${idFeatures}indicator` }),
      features({ id }),
      indicator_types({ id })
    ]
  }
}

