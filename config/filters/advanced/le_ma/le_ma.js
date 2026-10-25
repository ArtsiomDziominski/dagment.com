import number_of_records from '~/config/filters/advanced/components/number_of_records'
import dates from '~/config/filters/advanced/components/dates'
import types from '~/config/filters/advanced/components/types'
import group_participants from '~/config/filters/advanced/components/group/group_participants'

export default {
  "id": "le_ma_",
  "title": "Entity restructurings",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Entity restructurings for filtering",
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
    dates({ id: '' }),
    number_of_records({ id: '' }),
    group_participants(),
    types({ id: 'mergers_and_acquisitions' }),
  ]
}
