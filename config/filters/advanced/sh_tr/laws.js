import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersLaws = [
  {
    id: 'value',
    type: 'select',
    label: 'Laws',
    isSearch: true,
    tooltip: '',
    placeholder: 'Laws',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: mockFilters.le_legal_entities.laws || [
      {
        id: 'civil_code',
        name: 'Civil Code'
      },
      {
        id: 'tax_code',
        name: 'Tax Code'
      },
      {
        id: 'commercial_code',
        name: 'Commercial Code'
      },
      {
        id: 'labor_code',
        name: 'Labor Code'
      },
      {
        id: 'administrative_code',
        name: 'Administrative Code'
      }
    ],
    validations: []
  }
]

export default {
  id: 'laws',
  title: 'Laws',
  icon: '',
  tooltip: 'Filter transactions by laws',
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
      subFilters: subFiltersLaws
    },
    {
      id: 'is_not_any_of',
      type: 'availability',
      label: 'Is not any of',
      tooltip: '',
      subFilters: subFiltersLaws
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
