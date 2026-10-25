import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import data_sources from '~/config/filters/advanced/components/data_sources'
import dates from '~/config/filters/advanced/components/dates'
import categories from '~/config/filters/advanced/components/categories'
import classes from '~/config/filters/advanced/components/classes'
import data from '~/config/filters/advanced/components/data'
import group_districts from '~/config/filters/advanced/components/group/group_districts'
import features from '~/config/filters/advanced/components/features'
import registry_locations from '~/config/filters/advanced/components/registry_locations'
import group_land from '~/config/filters/advanced/components/group/group_land'
import property_use from '~/config/filters/advanced/components/property_use'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import water_frontages from '~/config/filters/advanced/components/water_frontages'
import real_estate_objects from '~/config/filters/advanced/assets/real_estate/real_estate_objects'

export default {
  id: `real_estate`,
  title: 'Real estate',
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
    // group_amounts,
    // group_authorities({ id: 'permit' }),
    categories(),
    classes(),
    data({ id: 'real_estate' }),
    // group_contacts(),
    data_sources,
    dates(),
    group_districts(),
    // documents,
    // group_events(),
    // group_features,
    {
      id: 'features',
      title: 'Features',
      icon: '',
      tooltip: 'Filter features',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        data({ id: 'real_estate_indicator' }),
        features({ id: 'real_estate' }),
        types({ id: `real_estate_indicator` })
      ]
    },
    // genders(),
    group_identifiers(),
    registry_locations({ id: 'real_estate' }),
    group_land({ id: '' }),
    // entity_types({ id: '' }),
    // matching_levels({ id: '' }),
    // names({ id: '' }),
    // nationalities({ id: '' }),
    number_of_records({ id: '' }),
    real_estate_objects,
    property_use(),
    // group_participants(),
    // group_products_and_services,
    // ownership_share(),
    // group_positions(),
    // race(),
    // group_roles(),
    // group_specifications(),
    {
      id: 'specifications',
      title: 'Specifications',
      icon: '',
      tooltip: 'Filter specifications',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        data({ id: 'real_estate_specification' }),
        measures({ id: 'real_estate_specification' }),
        specifications({ id: 'real_estate' }),
        types({ id: 'real_estate_specification' })
      ]
    },
    // group_statuses,
    types({ id: '' }),
    // use_types(),
    // work_types(),
    water_frontages()
  ]
}
