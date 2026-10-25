import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersIndustries = [
  {
    id: 'value',
    type: 'select',
    label: 'Violation levels',
    isSearch: false,
    tooltip: 'Select industries',
    placeholder: 'Violation levels',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: mockFilters.le_legal_entities.industries,
    validations: []
  }
]

export default function levels(params = { id: '' }) {
  const { id } = params
  const idLevels = id ? `${id}_` : ''

  return {
    id: `${idLevels}levels`,
    title: 'Levels',
    icon: '',
    tooltip: 'Industry selection',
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
        tooltip: 'Include specific industries',
        subFilters: subFiltersIndustries
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: 'Exclude specific industries',
        subFilters: subFiltersIndustries
      },
      {
        id: 'is_known',
        type: 'availability',
        label: 'Is known',
        tooltip: 'Known industries',
        subFilters: []
      },
      {
        id: 'is_unknown',
        type: 'availability',
        label: 'Is unknown',
        tooltip: 'Unknown industries',
        subFilters: []
      }
    ]
  }
}
