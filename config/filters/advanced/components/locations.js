import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersDefault({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Address types ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Address types ${labelPrefix}`,
      options: mockFilters.le_legal_entities.address_types,
      validations: []
    },
    ...advancedFields.currentAndHistorical,
    {
      id: 'value',
      type: 'select',
      label: `Locations ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Locations ${labelPrefix}`,
      multiple: true,
      options: mockFilters.le_legal_entities.address_locations,
      validations: []
    }
  ]
}

export default function locations(params = { id: '' }) {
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
    modifiers: ['availability', 'is_current', 'type'],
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
