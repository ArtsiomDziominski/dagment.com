import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFilters = [
  {
    id: 'type',
    type: 'select',
    label: 'Identifier types',
    isSearch: true,
    tooltip: '',
    placeholder: 'Identifier types',
    options: mockFilters.le_legal_entities.document_address_component_types,
    validations: []
  },
  ...advancedFields.startsWith,
  ...advancedFields.inputValue
]

export default function identifiers(params = {}) {
  const { id } = params
  const idIdentifiers = id ? `${id}_` : ''

  return {
    id: `${idIdentifiers}identifiers`,
    title: 'Identifiers',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'accuracy', 'is_current', 'type'],
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters
      },
      {
        id: 'is_known',
        type: 'availability',
        label: 'Is known',
        tooltip: '',
        subFilters: []
      },
      {
        id: 'is_unknown',
        type: 'availability',
        label: 'Is unknown',
        tooltip: '',
        subFilters: []
      }
    ]
  }
}
