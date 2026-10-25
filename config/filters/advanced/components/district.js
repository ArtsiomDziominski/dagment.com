import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'type',
    type: 'select',
    label: 'District types',
    isSearch: false,
    tooltip: '',
    placeholder: 'District types',
    multiple: false,
    excludeFromOtherAvailability: false,
    options: mockFilters.le_legal_entities.address_types,
    validations: []
  },
  {
    id: 'value',
    type: 'select',
    label: 'District',
    isSearch: false,
    tooltip: '',
    placeholder: 'District',
    multiple: true,
    excludeFromOtherAvailability: false,
    options: mockFilters.le_legal_entities.address_types,
    validations: []
  }
]

export default function district(params = { id: '' }) {
  const { id } = params
  const idDistricts = id ? `${id}_` : ''

  return {
    id: `districts`,
    title: 'Districts',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'type'],
    children: [
      {
        id: `${idDistricts}districts`,
        title: 'Districts #1',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: ['availability', 'type'],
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
    ]
  }
}
