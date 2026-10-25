import contacts from '~/config/filters/advanced/components/contacts'
import types from '~/config/filters/advanced/components/types'
import group_features from '~/config/filters/advanced/components/group/group_features'
import number_of_records from '~/config/filters/advanced/components/number_of_records'

export default {
  "id": "le_ct_",
  "title": "Contacts",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Contacts for filtering",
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
    contacts({ id: '' }),
    group_features(),
    number_of_records({ id: '' }),
    types({ id: 'contact' })
  ]
}
