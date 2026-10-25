import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import dates from '~/config/filters/advanced/components/dates'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import group_engines from '~/config/filters/advanced/components/group/group_engines'
import fuel from '~/config/filters/advanced/components/fuel'
import landing_types from '~/config/filters/advanced/components/landing_types'
import group_manufacturers from '~/config/filters/advanced/components/group/group_manufacturers'
import group_propellers from '~/config/filters/advanced/components/group/group_propellers'
import purposes from '~/config/filters/advanced/components/purposes'
import data from '~/config/filters/advanced/components/data'
import specifications from '~/config/filters/advanced/components/specifications'
import measures from '~/config/filters/advanced/components/measures'

export default {
  id: `aircraft`,
  title: 'Aircraft',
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
    group_addresses({ id: '' }),
    // group_amounts,
    // group_authorities({ id: 'tax' }),
    // categories(),
    // classes(),
    // data({ id: 'tax' }),
    // group_contacts(),
    // data_sources,
    dates(),
    group_engines(),
    // deed_types(),
    // documents,
    // group_events(),
    // exemptions(),
    group_features(),
    fuel({ id: '' }),
    // genders(),
    group_identifiers(),
    landing_types(),
    group_manufacturers(),
    // entity_types({ id: '' }),
    // matching_levels({ id: '' }),
    // names({ id: '' }),
    // nationalities({ id: '' }),
    number_of_records({ id: '' }),
    group_propellers(),
    purposes(),
    // group_participants(),
    // group_products_and_services,
    // ownership_share(),
    // group_positions(),
    // race(),
    // group_roles(),
    // group_participants(),
    {
      id: 'specifications',
      title: 'Specifications',
      prefixId: 'ac_ac_',
      icon: '',
      tooltip: 'Filter facilities by specifications',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        data({ id: 'specification' }),
        dates({ id: 'specification' }),
        measures({ id: 'specification' }),
        specifications({ id: '' }),
        types({ id: 'specification' })
      ]
    },
    group_statuses(),
    types({ id: '' }),
    // use_types(),
    // work_types()
  ]
}
