import mockFilters from '~/helpers/data/mock/mock-filters'

const subFiltersNumberOfRecords = [
  {
    id: 'value',
    type: 'select',
    label: 'Lines',
    isSearch: false,
    tooltip: '',
    placeholder: 'Lines',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: mockFilters.le_legal_entities.transaction_date_types || [],
    validations: []
  }
]

export default function lines(params = { id: '' }) {
  const { id } = params
  const idNumberOfRecords = id ? `${id}_` : ''

  return {
    id: `${idNumberOfRecords}lines`,
    title: 'Lines',
    icon: '',
    tooltip: 'Filter number of records',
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
        subFilters: subFiltersNumberOfRecords
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersNumberOfRecords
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
