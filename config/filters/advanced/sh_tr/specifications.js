import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'
import specifications from '~/config/filters/advanced/components/specifications'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import measures from '~/config/filters/advanced/components/measures'
import types from '~/config/filters/advanced/components/types'

const subFiltersSpecifications = [
  {
    id: 'type',
    type: 'select',
    label: 'Specification types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Specification types to include',
    options: mockFilters.le_legal_entities.specification_types || [
      {
        id: 'technical',
        name: 'Technical'
      },
      {
        id: 'quality',
        name: 'Quality'
      },
      {
        id: 'performance',
        name: 'Performance'
      },
      {
        id: 'safety',
        name: 'Safety'
      },
      {
        id: 'environmental',
        name: 'Environmental'
      },
      {
        id: 'compliance',
        name: 'Compliance'
      }
    ],
    validations: []
  },
  ...advancedFields.startsWith,
  {
    id: 'value',
    type: 'input',
    label: 'Values to include',
    tooltip: '',
    placeholder: 'Values to include',
    validations: []
  }
]

const id = 'specification'

export default {
  id,
  title: 'Specifications',
  icon: '',
  tooltip: 'Filter transactions by specifications',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: true
  },
  modifiers: [],
  children: [
    data({ id }),
    dates({ id }),
    measures({ id }),
    specifications({ id }),
    types({ id })
  ]
}

