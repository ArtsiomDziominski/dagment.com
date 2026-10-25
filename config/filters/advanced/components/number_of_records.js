
const subFiltersNumberOfRecords = [
  [
    {
      id: ':from',
      type: 'input',
      label: 'From',
      placeholder: 'From'
    },
    {
      id: ':to',
      type: 'input',
      label: 'To',
      placeholder: 'To'
    }
  ]
]

export default function number_of_records(params = { id: '' }) {
  const { id } = params
  const idNumberOfRecords = id ? `${id}_` : ''

  return {
    id: `${idNumberOfRecords}number_of_records`,
    title: 'Number of Records',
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
