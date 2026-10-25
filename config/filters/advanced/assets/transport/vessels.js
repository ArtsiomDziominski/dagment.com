import group_addresses from '~/config/filters/advanced/components/group/group_addresses'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import types from '~/config/filters/advanced/components/types'
import data_sources from '~/config/filters/advanced/components/data_sources'
import dates from '~/config/filters/advanced/components/dates'
import documents from '~/config/filters/advanced/assets/real_estate/documents'
import group_features from '~/config/filters/advanced/components/group/group_features'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import group_authorities from '~/config/filters/advanced/components/group/group_authorities'
import categories from '~/config/filters/advanced/components/categories'
import classes from '~/config/filters/advanced/components/classes'
import data from '~/config/filters/advanced/components/data'
import group_events from '~/config/filters/advanced/components/group/group_events'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_products_and_services from '~/config/filters/advanced/components/group/group_products_and_services'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import use_types from '~/config/filters/advanced/components/use_types'
import work_types from '~/config/filters/advanced/components/work_types'
import deed_types from '~/config/filters/advanced/components/deed_types'
import exemptions from '~/config/filters/advanced/components/exemptions'
import group_engines from '~/config/filters/advanced/components/group/group_engines'
import fuel from '~/config/filters/advanced/components/fuel'
import landing_types from '~/config/filters/advanced/components/landing_types'
import group_manufacturers from '~/config/filters/advanced/components/group/group_manufacturers'
import group_propellers from '~/config/filters/advanced/components/group/group_propellers'
import purposes from '~/config/filters/advanced/components/purposes'
import communication_details from '~/config/filters/advanced/components/communication_details'
import manufacturers from '~/config/filters/advanced/components/manufacturers'
import models from '~/config/filters/advanced/components/models'
import equipment from '~/config/filters/advanced/components/equipment'
import fishing_gear_types from '~/config/filters/advanced/components/fishing_gear_types'
import forebody_types from '~/config/filters/advanced/components/forebody_types'
import freezer_types from '~/config/filters/advanced/components/freezer_types'
import fuel_types from '~/config/filters/advanced/components/fuel_types'
import hull_configurations from '~/config/filters/advanced/components/hull_configurations'
import materials from '~/config/filters/advanced/components/materials'
import shapes from '~/config/filters/advanced/components/shapes'
import names from '~/config/filters/advanced/components/names'
import components from '~/config/filters/advanced/components/components'
import locations from '~/config/filters/advanced/components/locations'
import group_ports from '~/config/filters/advanced/components/group/group_ports'
import propulsion_types from '~/config/filters/advanced/components/propulsion_types'
import shipyards from '~/config/filters/advanced/components/shipyards'
import vms_systems from '~/config/filters/advanced/components/vms_systems'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'

export default {
  id: `vessels`,
  title: 'Vessels',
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
    communication_details(),
    // group_authorities({ id: 'tax' }),
    // categories(),
    // classes(),
    // data({ id: 'tax' }),
    // group_contacts(),
    // data_sources,
    dates(),
    {
      id: `engines`,
      title: 'Engines',
      icon: '',
      tooltip: 'Filter transactions by engines',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [manufacturers({ id: 'engine' }), models({ id: 'engine' })]
    },
    equipment(),

    // group_engines(),
    // deed_types(),
    // documents,
    // group_events(),
    // exemptions(),
    group_features(),
    fishing_gear_types(),
    forebody_types(),
    freezer_types(),
    fuel_types({ id: '' }),
    {
      id: `hull`,
      title: 'Hull',
      icon: '',
      tooltip: 'Filter transactions by hull',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [hull_configurations(), materials({ id: 'hull' }), shapes({ id: 'hull' })]
    },
    // genders(),
    group_identifiers(),
    // landing_types(),
    group_manufacturers(),
    // entity_types({ id: '' }),
    // matching_levels({ id: '' }),
    // names({ id: '' }),
    {
      id: `names`,
      title: 'Names',
      icon: '',
      tooltip: 'Filter transactions by names',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        {
          id: 'addresses',
          title: 'Addresses',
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
            components({ id: 'name_address' }),
            locations({ id: 'name_address' }),
            types({ id: `name_address` })
          ]
        },
        dates({ id: 'name' }),
        names({ id: '' })
      ]
    },
    // nationalities({ id: '' }),
    number_of_records({ id: '' }),
    group_ports(),
    propulsion_types(),
    // group_propellers(),
    purposes(),
    {
      id: `shipyards`,
      title: 'Shipyards',
      icon: '',
      tooltip: 'Filter transactions by names',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        {
          id: 'addresses',
          title: 'Addresses',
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
            components({ id: 'shipyard_address' }),
            locations({ id: 'shipyard_address' }),
            types({ id: `shipyard_address` })
          ]
        },
        shipyards({ id: '' })
      ]
    },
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
      prefixId: 've_ve_',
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
    vms_systems({ id: '' })
  ]
}
