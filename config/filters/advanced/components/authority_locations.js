import mockFilters from '~/helpers/data/mock/mock-filters'

function subFiltersDefault({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Authority locations ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Authority locations ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.address_locations,
      validations: []
    }
  ]
}

export default function authority_locations(params = { id: '' }) {
  const { id } = params
  const idAuthority = id ? `${id}_` : ''

  return {
    id: `${idAuthority}authority_locations`,
    title: 'Locations',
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
        subFilters: subFiltersDefault({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersDefault({ labelPrefix: 'to exclude' })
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
