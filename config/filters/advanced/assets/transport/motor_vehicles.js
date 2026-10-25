import commercial_use from '~/config/filters/advanced/assets/transport/motor_vehicles/commercial_use'
import members from '~/config/filters/advanced/assets/transport/motor_vehicles/members'
import motor_vehicles from '~/config/filters/advanced/assets/transport/motor_vehicles/motor_vehicles'
import odometer_reading from '~/config/filters/advanced/assets/transport/motor_vehicles/odometer_reading'
import recalls from '~/config/filters/advanced/assets/transport/motor_vehicles/towing'
import relocations from '~/config/filters/advanced/assets/transport/motor_vehicles/relocations'
import road_accidents from '~/config/filters/advanced/assets/transport/motor_vehicles/road_accidents'
import thefts from '~/config/filters/advanced/assets/transport/motor_vehicles/thefts'
import unclaimed_motor_vehicles from '~/config/filters/advanced/assets/transport/motor_vehicles/abandoned_vehicles'
import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import types from '~/config/filters/advanced/components/types'
import sales from '~/config/filters/advanced/assets/transport/motor_vehicles/sales'

export default {
  id: `motor_vehicles`,
  title: 'Motor vehicles',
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
    commercial_use,
    members,
    motor_vehicles,
    odometer_reading,
    recalls,
    relocations,
    road_accidents,
    sales,
    thefts,
    unclaimed_motor_vehicles,
    // group_addresses({ id: '' }),
    // group_amounts,
    // communication_details(),
    // group_authorities({ id: 'tax' }),
    // categories(),
    // classes(),
    // data({ id: 'tax' }),
    // group_contacts(),
    // data_sources,
    // dates(),
    // equipment(),
    // group_engines(),
    // deed_types(),
    // documents,
    // group_events(),
    // exemptions(),
    // group_features(),
    // fishing_gear_types(),
    // forebody_types(),
    // freezer_types(),
    // fuel_types({ id: '' }),
    // genders(),
    // group_identifiers(),
    // landing_types(),
    // group_manufacturers(),
    // entity_types({ id: '' }),
    // matching_levels({ id: '' }),
    // names({ id: '' }),
    // nationalities({ id: '' }),
    // number_of_records({ id: '' }),
    // group_ports(),
    // propulsion_types(),
    // group_propellers(),
    // purposes(),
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
      prefixId: 'mv_mv_',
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
    }
    // group_statuses,
    // types({ id: '' }),
    // use_types(),
    // work_types()
    // vms_systems({ id: '' })
  ]
}
