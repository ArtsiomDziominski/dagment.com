import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersAuthoritiesShort = [
  {
    id: 'location',
    type: 'select',
    label: 'Locations to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Locations to include',
    multiple: false,
    options: mockFilters.le_legal_entities.transaction_authority_locations || [],
    validations: []
  },
  {
    id: 'value',
    type: 'select',
    label: 'Authorities to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Authorities to include',
    multiple: false,
    options: mockFilters.le_legal_entities.transaction_authorities || [],
    validations: []
  }
]

const subFiltersAuthoritiesShortLocations = [
  {
    id: 'value',
    type: 'select',
    label: 'Authorities to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Authorities to include',
    multiple: false,
    options: mockFilters.le_legal_entities.transaction_authorities || [],
    validations: []
  }
]


export default {
  id: 'authoritiesShort',
  title: 'Authorities',
  icon: '',
  tooltip: 'Filter transactions by authorities',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
  },
  modifiers: [],
  children: [
    {
      id: 'transaction_authorities',
      title: 'Authorities',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: ['availability', 'location'],
      filters: [
        {
          id: 'is_any_of',
          type: 'availability',
          label: 'Is any of',
          tooltip: '',
          subFilters: subFiltersAuthoritiesShort
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: '',
          subFilters: subFiltersAuthoritiesShort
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
    },
    {
      id: 'transaction_authority_locations',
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
          subFilters: subFiltersAuthoritiesShortLocations
        },
        {
          id: 'is_not_any_of',
          type: 'availability',
          label: 'Is not any of',
          tooltip: '',
          subFilters: subFiltersAuthoritiesShortLocations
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
  ]
}

