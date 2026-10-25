import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFilters = [
  {
    id: 'type',
    type: 'select',
    label: 'Specification types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Specification types',
    multiple: false,
    excludeFromOtherAvailability: false,
    options: mockFilters.le_legal_entities.address_types,
    validations: []
  },
  {
    id: 'measure',
    type: 'select',
    label: 'Specification types',
    isSearch: false,
    tooltip: '',
    placeholder: 'Specification types',
    multiple: false,
    excludeFromOtherAvailability: false,
    options: mockFilters.le_legal_entities.address_types,
    validations: []
  },
  ...advancedFields.currentAndHistorical,
  [
    {
      id: ':from',
      type: 'input',
      label: 'From',
      tooltip: '',
      placeholder: 'From',
      validations: []
    },
    {
      id: ':to',
      type: 'input',
      label: 'To',
      tooltip: '',
      placeholder: 'To',
      validations: []
    }
  ]
]

export default function ownership_share(params = { id: '' }) {
  const { id } = params
  const idOwnershipShare = id ? `${id}_` : ''

  return {
    id: `${idOwnershipShare}ownership_share`,
    title: 'Ownership share',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'is_current', 'type', 'measure'],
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
