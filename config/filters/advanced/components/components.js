import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

function componentField({ labelPrefix } = { labelPrefix: '' }) {

  return [
    {
      id: 'type',
      type: 'select',
      label: `Component types ${labelPrefix}`,
      isSearch: false,
      tooltip: '',
      placeholder: `Component types ${labelPrefix}`,
      multiple: false,
      excludeFromOtherAvailability: false,
      options: mockFilters.le_legal_entities.address_component_types,
      validations: []
    },
    ...advancedFields.startsWith,
    ...advancedFields.inputValue
  ]
}

export default function components(params = { id: '' }) {
  const { id } = params
  const idComponents = id ? `${id}_` : ''
  return {
    id: `components`,
    title: 'Components',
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
        id: `${idComponents}components`,
        title: 'Components',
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
            id: `${idComponents}component_names`,
            title: 'Component #1',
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
                subFilters: componentField({ labelPrefix: 'to include' })
              },
              {
                id: 'is_not_any_of',
                type: 'availability',
                label: 'Is not any of',
                tooltip: '',
                subFilters: componentField({ labelPrefix: 'to exclude' })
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
        id: `${idComponents}component_types`,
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
            subFilters: advancedFields.getComponentTypes({ labelPrefix: 'to include' })
          },
          {
            id: 'is_not_any_of',
            type: 'availability',
            label: 'Is not any of',
            tooltip: '',
            subFilters: advancedFields.getComponentTypes({ labelPrefix: 'to exclude' })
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
