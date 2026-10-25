import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'value',
    type: 'select',
    label: 'Property use',
    isSearch: false,
    tooltip: '',
    placeholder: 'Property use',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: [],
    validations: []
  }
]

export default function property_use(params = { id: '' }) {
  const { id } = params
  const idPropertyUse = id ? `${id}_` : ''

  return {
    id: `${idPropertyUse}property_use`,
    title: 'Property use',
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
        subFilters
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters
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
