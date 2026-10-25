import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import contacts from '~/config/filters/advanced/components/contacts'
import data from '~/config/filters/advanced/components/data'
import authorities from '~/config/filters/advanced/components/authorities'
import authority_locations from '~/config/filters/advanced/components/authority_locations'
import identifiers from '~/config/filters/advanced/components/identifiers'
import entity_types from '~/config/filters/advanced/components/entity_types'
import matching_levels from '~/config/filters/advanced/components/matching_levels'
import names from '~/config/filters/advanced/components/names'
import positions from '~/config/filters/advanced/components/positions'
import roles from '~/config/filters/advanced/components/roles'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import features from '~/config/filters/advanced/components/features'
import group_amounts from '~/config/filters/advanced/components/group/group_amounts'
import data_sources from '~/config/filters/advanced/components/data_sources'
import number_of_records from '~/config/filters/advanced/components/number_of_records'
import group_participants from '~/config/filters/advanced/components/group/group_participants'
import group_statuses from '~/config/filters/advanced/components/group/group_statuses'
import body_types from '~/config/filters/advanced/components/body_types'
import cabin_types from '~/config/filters/advanced/components/cabin_types'
import colours from '~/config/filters/advanced/components/colours'
import group_engines from '~/config/filters/advanced/components/group/group_engines'
import equipment from '~/config/filters/advanced/components/equipment'
import factories from '~/config/filters/advanced/components/factories'
import group_features from '~/config/filters/advanced/components/group/group_features'
import fuel from '~/config/filters/advanced/components/fuel'
import fuel_types from '~/config/filters/advanced/components/fuel_types'
import fuel_emission_standards from '~/config/filters/advanced/components/fuel_emission_standards'
import gearboxes from '~/config/filters/advanced/components/gearboxes'
import group_identifiers from '~/config/filters/advanced/components/group/group_identifiers'
import group_manufacturers from '~/config/filters/advanced/components/group/group_manufacturers'
import purposes from '~/config/filters/advanced/components/purposes'
import group_specifications from '~/config/filters/advanced/components/group/group_specifications'
import steering_systems from '~/config/filters/advanced/components/steering_systems'
import tires from '~/config/filters/advanced/components/tires'

export default {
  id: 'motor_vehicles',
  title: 'Motor vehicles',
  prefixId: 'mv_cu_',
  icon: '',
  tooltip: 'Filter facilities by commercial usage',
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
      tooltip: 'Filter transactions by addresses',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        components({ id: 'address' }),
        dates({ id: 'address' }),
        locations({ id: 'address' }),
        types({ id: `address`})
      ]
    },
    group_amounts,
    body_types(),
    cabin_types(),
    colours(),
    data({ id: 'road_transport' }),
    dates({ id: '' }),
    group_engines({ id: '' }),
    equipment(),
    {
      id: 'factories',
      title: 'Factories',
      icon: '',
      tooltip: 'Filter transactions by factories',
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
          tooltip: 'Filter transactions by addresses',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: [],
          children: [
            components({ id: 'factory_address' }),
            dates({ id: 'factory_address' }),
            locations({ id: 'factory_address' }),
            types({ id: `factory_address`})
          ]
        },
        factories(),
        {
          id: 'features',
          title: 'Features',
          icon: '',
          tooltip: 'Filter facilities by features',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: [],
          children: [
            features({ id: `factory` }),
            types({ id: `factory_indicator` })
          ]
        }
      ]
    },
    group_features(),
    fuel_types({ id: '' }),
    fuel_emission_standards({ id: '' }),
    gearboxes({ id: '' }),
    group_identifiers({ id: '' }),
    group_manufacturers({ id: '' }),
    number_of_records(),
    purposes(),
    group_specifications(),
    group_statuses(),
    steering_systems(),
    tires(),
    types(),
  ]
}
