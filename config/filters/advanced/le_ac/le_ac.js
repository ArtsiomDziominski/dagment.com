import dates from '~/config/filters/advanced/components/dates'
import currencies from '~/config/filters/advanced/components/currencies'
import lines from '~/config/filters/advanced/components/lines'
import values from '~/config/filters/advanced/components/values'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_participants from '~/config/filters/advanced/components/group/group_participants'

export default {
  "id": "le_ac_",
  "title": "Financials",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Financials for filtering",
    "default": ""
  },
  "badge": {},
  "access": {
    "disabledForUserStatus": [
      "notReg"
    ],
    "description": "Available only for registered users",
    "isShow": true,
    "entities": [
      "le_legal_entities"
    ]
  },
  "children": [
    currencies({ id: 'accounting' }),
    dates({ id: '' }),
    lines({ id: 'accounting' }),
    number_of_records({ id: '' }),
    group_participants({ id: '', hideFilter: ['dates', 'documents', 'features', 'participant_genders', 'participant_nationalities', 'participant_race', 'specifications'] }),
    values({ id: 'accounting_line' })
  ]
}
