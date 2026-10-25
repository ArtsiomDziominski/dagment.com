import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersFundingSources = [
  {
    id: 'value',
    type: 'select',
    label: 'Funding sources',
    isSearch: false,
    tooltip: '',
    placeholder: 'Funding sources',
    multiple: true,
    options: mockFilters.le_legal_entities.funding_sources || [
      {
        id: 'government',
        name: 'Government'
      },
      {
        id: 'private',
        name: 'Private'
      },
      {
        id: 'public',
        name: 'Public'
      },
      {
        id: 'international',
        name: 'International'
      },
      {
        id: 'foundation',
        name: 'Foundation'
      }
    ],
    validations: []
  }
]

export default {
  id: 'funding_sources',
  title: 'Funding Sources',
  icon: '',
  tooltip: 'Filter transactions by funding sources',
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
      subFilters: subFiltersFundingSources
    },
    {
      id: 'is_not_any_of',
      type: 'availability',
      label: 'Is not any of',
      tooltip: '',
      subFilters: subFiltersFundingSources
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

