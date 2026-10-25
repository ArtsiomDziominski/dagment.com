import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function subFiltersDates({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'type',
      type: 'select',
      label: `Date types ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Date types ${labelPrefix}`,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.transaction_date_types || [],
      validations: []
    },
    ...advancedFields.datepickerWithSelect
  ]
}

function subFiltersDateTypes({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Date types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Date types ${labelPrefix}`,
      multiple: true,
      excludeFromOtherAvailability: true,
      options: mockFilters.le_legal_entities.transaction_date_types || [],
      validations: []
    }
  ]
}

export default function dates(params = { id: '' }) {
  const { id } = params
  const idDates = id ? `${id}_` : ''

  return {
    id: 'dates',
    title: 'Dates',
    icon: '',
    tooltip: 'Filter dates',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: 'dates',
        title: 'Dates',
        icon: '',
        tooltip: '',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        children: [
          {
            id: `${idDates}`,
            title: 'Date #1',
            icon: '',
            tooltip: '',
            badge: {},
            access: {
              disabledForUserStatus: [],
              description: '',
              isShow: true
            },
            modifiers: ['availability', 'is_current', 'type'],
            filters: [
              {
                id: 'is_any_of',
                type: 'availability',
                label: 'Is any of',
                tooltip: '',
                subFilters: subFiltersDates({ labelPrefix: 'to include' })
              },
              {
                id: 'is_not_any_of',
                type: 'availability',
                label: 'Is not any of',
                tooltip: '',
                subFilters: subFiltersDates({ labelPrefix: 'to exclude' })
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
      },
      {
        id: `${idDates}date_types`,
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
            subFilters: subFiltersDateTypes({ labelPrefix: 'to include' })
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: subFiltersDateTypes({ labelPrefix: 'to exclude' })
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
