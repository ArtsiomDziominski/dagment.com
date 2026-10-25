import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFilters = [
  {
    id: 'type',
    type: 'select',
    label: 'Specification',
    isSearch: false,
    tooltip: '',
    placeholder: 'Specification',
    options: mockFilters.le_legal_entities.specification_types || [
      {
        id: 'technical',
        name: 'Technical'
      },
      {
        id: 'quality',
        name: 'Quality'
      },
      {
        id: 'performance',
        name: 'Performance'
      },
      {
        id: 'safety',
        name: 'Safety'
      },
      {
        id: 'environmental',
        name: 'Environmental'
      },
      {
        id: 'compliance',
        name: 'Compliance'
      }
    ],
    validations: []
  },
  {
    id: 'type',
    type: 'select',
    label: 'Measures',
    isSearch: false,
    tooltip: '',
    placeholder: 'Measures',
    options: mockFilters.le_legal_entities.specification_types || [
      {
        id: 'technical',
        name: 'Technical'
      },
      {
        id: 'quality',
        name: 'Quality'
      },
      {
        id: 'performance',
        name: 'Performance'
      },
      {
        id: 'safety',
        name: 'Safety'
      },
      {
        id: 'environmental',
        name: 'Environmental'
      },
      {
        id: 'compliance',
        name: 'Compliance'
      }
    ],
    validations: []
  },
  ...advancedFields.currentAndHistorical,
  ...advancedFields.inputFromTo

]

export default function specifications(params = { id: '' }) {
  const { id } = params
  const idSpecifications = id ? `${id}_` : ''

  return {
    id: `specifications`,
    title: 'Specifications',
    icon: '',
    tooltip: '',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: `${idSpecifications}specifications`,
        title: 'Specification #1',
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
    ]
  }
}
