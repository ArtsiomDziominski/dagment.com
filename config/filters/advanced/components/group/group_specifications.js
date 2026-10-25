import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import types from '~/config/filters/advanced/components/types'
import specification_types from '~/config/filters/advanced/components/specification_types'

const id = 'specification'

export default function group_specifications(params = { id: '' }) {
  const { id } = params
  const idSpecifications = id ? `${id}_` : ''

  return {
    id: 'specifications',
    title: 'Specifications',
    icon: '',
    tooltip: 'Filter facilities by specifications',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      data({ id: `${idSpecifications}specification` }),
      dates({ id: `${idSpecifications}specification` }),
      measures({ id: `${idSpecifications}specification` }),
      specifications({ id }),
      specification_types({ id })
    ]
  }
}
