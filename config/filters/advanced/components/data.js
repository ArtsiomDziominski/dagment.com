import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersData({ labelPrefix } = { labelPrefix: '' }) {
  return [
    ...advancedFields.getDateType({ labelPrefix }),
    ...advancedFields.startsWith,
    ...advancedFields.getInputValue({ labelPrefix })
  ]
}

function subFiltersDataTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Data types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Data types ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.transaction_data_types || [],
      validations: []
    }
  ]
}

export default function data(params = { id: '' }) {
  const { id } = params
  const idData = id ? `${id}_` : ''

  return {
    id: `data`,
    title: 'Data',
    icon: '',
    tooltip: 'Filter data',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: `${idData}data`,
        title: 'Data',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: ['availability', 'accuracy', 'type'],
        filters: [
          {
            id: 'is_any_of',
            type: 'availability',
            label: 'Is any of',
            tooltip: '',
            subFilters: subFiltersData({ labelPrefix: 'to include' })
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: subFiltersData({ labelPrefix: 'to exclude' })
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
        id: `${idData}data_types`,
        title: 'Types',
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
            subFilters: subFiltersDataTypes({ labelPrefix: 'to include' })
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: subFiltersDataTypes({ labelPrefix: 'to exclude' })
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
