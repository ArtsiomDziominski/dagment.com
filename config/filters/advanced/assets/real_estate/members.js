import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_contacts from '~/config/filters/advanced/components/group/group_contacts'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import entity_types from '~/config/filters/advanced/components/entity_types'
import matching_levels from '~/config/filters/advanced/components/matching_levels'
import names from '~/config/filters/advanced/components/names'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_positions from '~/config/filters/advanced/components/group_positions'
import group_roles from '~/config/filters/advanced/components/group/group_roles'
import types from '~/config/filters/advanced/components/types'
import data_sources from '~/config/filters/advanced/components/data_sources'
import dates from '~/config/filters/advanced/components/dates'
import group_features from '~/config/filters/advanced/components/group/group_features'
import genders from '~/config/filters/advanced/components/genders'
import nationalities from '~/config/filters/advanced/components/nationalities'
import race from '~/config/filters/advanced/components/race'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_documents from '~/config/filters/advanced/components/group/group_documents'
import group_ownership_share from '~/config/filters/advanced/components/group/group_ownership_share'

export default {
  id: `members`,
  title: 'Members',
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
    group_addresses(),
    group_contacts(),
    data_sources,
    dates(),
    group_documents(),
    group_features(),
    genders(),
    group_identifiers(),
    entity_types({ id: '' }),
    matching_levels({ id: '' }),
    names({ id: '' }),
    nationalities({ id: '' }),
    number_of_records({ id: '' }),
    group_ownership_share(),
    group_positions(),
    race(),
    group_roles(),
    group_specifications(),
    types()
  ]
}
