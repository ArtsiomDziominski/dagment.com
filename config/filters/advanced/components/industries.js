import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersIndustries = [
  {
    id: 'value',
    type: 'select',
    label: 'Industries to include',
    isSearch: true,
    tooltip: 'Select industries',
    placeholder: 'Industries to include',
    multiple: true,
    options: mockFilters.le_legal_entities.industries,
    validations: []
  }
]

export default function industries(params = { id: '' }) {
  const { id } = params
  const idIndustries = id ? `${id}_` : ''

  return {
    id: `${idIndustries}industries`,
    title: 'Industries',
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
