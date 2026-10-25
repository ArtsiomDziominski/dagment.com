import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersDefault = [
  {
    id: 'value',
    type: 'select',
    label: 'Locations',
    isSearch: true,
    tooltip: '',
    placeholder: 'Locations',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: mockFilters.le_legal_entities.address_locations,
    validations: []
  }
]

export default function locations_value(params = { id: '' }) {
  const { id } = params
  const idLocations = id ? `${id}_` : ''

  return {
    id: `${idLocations}locations`,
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
        subFilters: subFiltersDefault
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersDefault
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
