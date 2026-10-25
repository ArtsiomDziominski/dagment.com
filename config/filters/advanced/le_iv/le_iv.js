import broken_laws from '~/config/filters/advanced/components/broken_laws'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import inspected_objects from '~/config/filters/advanced/components/inspected_objects'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_inspections from '~/config/filters/advanced/components/group/group_inspections'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_places_of_business from '~/config/filters/advanced/components/group/group_places_of_business'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import group_violation from '~/config/filters/advanced/components/group/group_violation'

export default {
  id: 'le_iv_',
  title: 'Inspections & Violations',
  icon: '',
  expandedByDefault: false,
  tooltip: {
    legal_entity: 'Inspections & Violations',
    default: ''
  },
  badge: {},
  access: {
    disabledForUserStatus: [''],
    description: '',
    isShow: true,
    entities: ['le_legal_entities']
  },
  children: [
    group_addresses(),
    group_amounts,
    group_authorities({ id: 'inspections_and_violations' }),
    broken_laws({ id: '' }),
    data({ id: '' }),
    dates({ id: '' }),
    group_features({ id: '' }),
    group_identifiers(),
    inspected_objects({ id: '' }),
    group_inspections,
    number_of_records({ id: '' }),
    group_participants(),
    group_places_of_business(),
    group_specifications(),
    group_statuses(),
    types({ id: '' }),
    group_violation
  ]
}
