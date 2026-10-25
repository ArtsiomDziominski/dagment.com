import address_component_names from '~/config/filters/advanced/le_le/address_component_types.js'
import registration_authority from '~/config/filters/advanced/le_le/registration_authority'
import data_types from '~/config/filters/advanced/le_le/data_types.js'
import date_types from '~/config/filters/advanced/le_le/date_types.js'
import employees_number from '~/config/filters/advanced/le_le/employees_number.js'
import features from '~/config/filters/advanced/le_le/features.js'
import industry from '~/config/filters/advanced/le_le/industry.js'
import registry_locations from '~/config/filters/advanced/le_le/registry_locations.js'
import legislation from '~/config/filters/advanced/le_le/legislation.js'
import name from '~/config/filters/advanced/le_le/name.js'
import types_by_size from '~/config/filters/advanced/le_le/types_by_size.js'
import specification_data from '~/config/filters/advanced/le_le/specification_data.js'
import status_data from '~/config/filters/advanced/le_le/status_data.js'
import types from '~/config/filters/advanced/le_le/types.js'

export default {
  "id": "le_le_",
  "title": "Company data",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Basic data for filtering",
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
    address_component_names,
    registration_authority,
    data_types,
    date_types,
    employees_number,
    features,
    industry,
    registry_locations,
    legislation,
    name,
    types_by_size,
    specification_data,
    status_data,
    types
  ]
}
