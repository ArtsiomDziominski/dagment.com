import mockFilters from '~/helpers/data/mock/mock-filters'
import advancedFields from '~/config/filters/advanced/fields/advancedFields'

const subFiltersParticipantContacts = [
  {
    id: 'type',
    type: 'select',
    label: 'Contact types',
    isSearch: true,
    tooltip: '',
    placeholder: 'Contact types',
    options: mockFilters.le_legal_entities.participant_contact_types,
    validations: []
  },
  ...advancedFields.startsWith,
  ...advancedFields.inputValue
]

export default function contacts(params = { id: '' }) {
  const { id } = params
  const idContacts = id ? `${id}_` : ''

  return {
    id: `${idContacts}contacts`,
    title: 'Contacts',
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
        subFilters: subFiltersParticipantContacts
      },
      {
        id: 'is_not_any_of',
        type: 'availability',
        label: 'Is not any of',
        tooltip: '',
        subFilters: subFiltersParticipantContacts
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
