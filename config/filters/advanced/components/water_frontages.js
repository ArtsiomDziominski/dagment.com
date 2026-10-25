import mockFilters from '~/helpers/data/mock/mock-filters'

const subFilters = [
  {
    id: 'value',
    type: 'select',
    label: 'Water frontages',
    isSearch: false,
    tooltip: '',
    placeholder: 'Water frontages',
    multiple: true,
    excludeFromOtherAvailability: true,
    options: [],
    validations: []
  }
]

export default function water_frontages(params = { id: '' }) {
  const { id } = params
  const idWaterFrontages = id ? `${id}_` : ''

  return {
    id: `${idWaterFrontages}water_frontages`,
    title: 'Water frontages',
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
