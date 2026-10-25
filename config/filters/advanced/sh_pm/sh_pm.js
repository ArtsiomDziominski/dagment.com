import dates from '~/config/filters/advanced/components/dates'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_places_of_business from '~/config/filters/advanced/components/group/group_places_of_business'
import group_products_and_services from '~/config/filters/advanced/components/group/group_products_and_services'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import types from '~/config/filters/advanced/components/types'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import data from '~/config/filters/advanced/components/data'
import group_features from '~/config/filters/advanced/components/group/group_features'

export default {
  "id": "le_pm_",
  "title": "Permits",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Permits for filtering",
    "default": ""
  },
  "badge": {},
  "access": {
    "disabledForUserStatus": [],
    "description": "Available only for registered users",
    "isShow": true,
    "entities": [
      "le_legal_entities"
    ]
  },
  "children": [
    group_addresses(),
    group_amounts,
    group_authorities({ id: 'permit' }),
    data({ id: 'permit' }),
    // data_sources,
    dates(),
    // group_events(),
    group_features(),
    group_identifiers(),
    number_of_records({ id: '' }),
    group_participants(),
    group_places_of_business(),
    group_products_and_services,
    group_specifications(),
    group_statuses(),
    types({ id: 'permit' })
  ]
}
