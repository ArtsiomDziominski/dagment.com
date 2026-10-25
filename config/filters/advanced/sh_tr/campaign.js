import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFiltersCampaignData = [
  {
    id: 'type',
    type: 'select',
    label: 'Data types to include',
    isSearch: true,
    tooltip: '',
    placeholder: 'Data types to include',
    options: mockFilters.le_legal_entities.campaign_data_types || [],
    validations: []
  },
  ...advancedFields.startsWith,
  {
    id: 'value',
    type: 'input',
    label: 'Values to include...',
    tooltip: '',
    placeholder: 'Values to include...',
    validations: []
  }
]

const subFiltersCampaignDataTypes = [
  {
    id: 'value',
    type: 'select',
    label: 'Data types',
    isSearch: true,
    tooltip: '',
    placeholder: 'Data types',
    multiple: true,
    options: mockFilters.le_legal_entities.campaign_data_types || [],
    validations: []
  }
]

export default {
  id: 'Campaigns',
  title: 'Campaigns',
  icon: '',
  tooltip: 'Filter transactions by campaign data',
  badge: {},
  access: {
    disabledForUserStatus: [],
    description: '',
    isShow: false
  },
  modifiers: [],
  children: [
    {
      id: 'Data',
      title: 'Data',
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
          id: 'campaign_data',
          title: 'Data',
          icon: '',
          tooltip: 'Filter transactions by campaign data',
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
              subFilters: subFiltersCampaignData
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersCampaignData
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
          id: 'campaign_data_types',
          title: 'Types',
          icon: '',
          tooltip: 'Filter transactions by campaign data types',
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
              subFilters: subFiltersCampaignDataTypes
            },
            {
              id: 'is_not_any_of',
              type: 'availability',
              label: 'Is not any of',
              tooltip: '',
              subFilters: subFiltersCampaignDataTypes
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
  ]
}
