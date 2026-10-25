import mockFilters from '~/helpers/data/mock/mock-filters'
import purposes from '~/config/filters/advanced/components/purposes'

const subFiltersPurposes = [
  {
    id: 'value',
    type: 'select',
    label: 'Purposes to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Purposes to include',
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

export default {
  id: 'Purposes',
  title: 'Purposes',
  icon: '',
  tooltip: 'Filter transactions by purposes',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
  },
  modifiers: ['availability'],
  children: [
    purposes()
  ]
}

