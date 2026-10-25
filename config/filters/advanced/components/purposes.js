import mockFilters from '~/helpers/data/mock/mock-filters'

function subFilters({ labelPrefix } = { labelPrefix: '' }) {
  return [
    {
      id: 'value',
      type: 'select',
      label: `Purposes ${labelPrefix}`,
      isSearch: true,
      tooltip: '',
      placeholder: `Purposes ${labelPrefix}`,
      excludeFromOtherAvailability: true,
      multiple: true,
      options: mockFilters.le_legal_entities.purposes || [
        {
          id: 'procurement',
          name: 'Procurement'
        },
        {
          id: 'construction',
          name: 'Construction'
        },
        {
          id: 'consulting',
          name: 'Consulting'
        },
        {
          id: 'maintenance',
          name: 'Maintenance'
        },
        {
          id: 'supply',
          name: 'Supply'
        },
        {
          id: 'service',
          name: 'Service'
        },
        {
          id: 'research',
          name: 'Research'
        },
        {
          id: 'development',
          name: 'Development'
        }
      ],
      validations: []
    }
  ]
}

export default function purposes(params = {}) {
  const { filterName, entity } = params
  const nameId = filterName ? `${filterName}_` : ''
  const entityId = entity ? `${entity}_` : ''

  return {
    id: `${nameId}${entityId}purposes`,
    title: 'Purposes',
    icon: '',
    tooltip: 'Filter purposes',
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
        subFilters: subFilters({ labelPrefix: 'to include' })
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFilters({ labelPrefix: 'to exclude' })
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
