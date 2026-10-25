import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersAmounts({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'kind',
      type: 'select',
      label: `Kinds ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Kinds ${labelPrefix}`,
      multiple: false,
      options: [],
      validations: []
    },
    {
      id: 'type',
      type: 'select',
      label: `Types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Types ${labelPrefix}`,
      multiple: false,
      options: [],
      validations: []
    },
    {
      id: 'class',
      type: 'select',
      label: `Classes ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Classes ${labelPrefix}`,
      multiple: false,
      options: [],
      validations: []
    },
    {
      id: 'currency',
      type: 'select',
      label: `Currencies ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Currencies ${labelPrefix}`,
      multiple: false,
      options: [],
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
        inputType: 'number',
        validations: []
      },
      {
        id: ':to',
        type: 'input',
        label: 'To',
        tooltip: '',
        placeholder: 'To',
        inputType: 'number',
        validations: []
      }
    ]
  ]
}

export default function amount_of_capital(params = { id: '' }) {
  const { id } = params
  const idShare = id ? `${id}_` : ''

  return {
    id: `${idShare}share_total_price`,
    title: 'Amount of capital',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: ['availability', 'is_current', 'type', 'currency', 'kind', 'class'],
    filters: [
      {
        id: 'is_any_of',
        type: 'availability',
        label: 'Is any of',
        tooltip: '',
        subFilters: subFiltersAmounts({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersAmounts({ labelPrefix: 'to exclude' })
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
