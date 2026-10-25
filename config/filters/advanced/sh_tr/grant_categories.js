import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersGrantCategories = [
  {
    id: 'value',
    type: 'select',
    label: 'Grant categories',
    isSearch: false,
    tooltip: '',
    placeholder: 'Grant categories',
    multiple: true,
    options: mockFilters.le_legal_entities.grant_categories || [
      {
        id: 'education',
        name: 'Education'
      },
      {
        id: 'healthcare',
        name: 'Healthcare'
      },
      {
        id: 'research',
        name: 'Research'
      },
      {
        id: 'social',
        name: 'Social Services'
      },
      {
        id: 'environment',
        name: 'Environment'
      },
      {
        id: 'arts',
        name: 'Arts & Culture'
      }
    ],
    validations: []
  }
]

export default {
  id: 'grant_categories',
  title: 'Grant Categories',
  icon: '',
  tooltip: 'Filter transactions by grant categories',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
  },
  modifiers: ['availability'],
  filters: [
    {
      id: 'is_any_of',
      type: 'availability',
      label: 'Is any of',
      tooltip: '',
      subFilters: subFiltersGrantCategories
    },
    {
      id: 'is_not_any_of',
      type: 'availability',
      label: 'Is not any of',
      tooltip: '',
      subFilters: subFiltersGrantCategories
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

