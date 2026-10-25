import mockFilters from '~/helpers/data/mock/mock-filters'

function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Identifier types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Identifier types ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: false,
      options: mockFilters.le_legal_entities.address_types,
      validations: []
    }
  ]
}

export default function identifier_types(params = { id: '' }) {
  const { id } = params
  const idType = id ? `${id}_` : ''

  return {
    id: `${idType}identifier_types`,
    title: 'Types',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability'],
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters: subFilters({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFilters({ labelPrefix: 'to exclude' })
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
