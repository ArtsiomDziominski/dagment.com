import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFiltersAmounts = [
  {
    id: 'value',
    type: 'select',
    label: 'Share kinds',
    isSearch: false,
    tooltip: '',
    placeholder: 'Share kinds',
    multiple: true,
    options: [],
    validations: []
  }
]

export default function kinds(params = { id: '' }) {
  const { id } = params
  const idShare = id ? `${id}_` : ''

  return {
    id: `${idShare}kinds`,
    title: 'Kinds',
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
        subFilters: subFiltersAmounts
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersAmounts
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
