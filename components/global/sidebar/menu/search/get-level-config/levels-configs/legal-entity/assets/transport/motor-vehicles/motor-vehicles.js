export default {
  addresses: ['section'],
  amount: ['section'],
  'Body types': ['valueSelect', 'am_rt_body_types', 'body_types', 'Body types'],
  'Cabin types': ['valueSelect', 'am_rt_cabin_types', 'cabin_types', 'Cabin types'],
  'Colours.Colour #1': {
    param: 'am_rt_colours[availability=][application_area=]',
    fields: [
      {
        type: 'select',
        paramPart: 'application_area=',
        filtersKey: 'colour_application_area',
        placeholderPart: 'Application area'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'colours',
        placeholderPart: 'Colours'
      }
    ]
  },
  data: ['section', { type: 'road_transport' }],
  dates: ['section'],
  'Engines.Manufacturers': [
    'valueSelect',
    'am_rt_engine_manufacturers',
    'engine_manufacturers',
    'Manufacturers'
  ],
  'Engines.Models': ['valueSelect', 'am_rt_engine_models', 'engine_models', 'Models'],
  'Engines.Types': ['am_rt_engine_types', 'engine_types', 'Engine types'],
  Equipment: ['valueSelect', 'am_rt_equipment', 'equipment', 'Equipment'],
  'Factories.Addresses.Components.Components.Component #1': [
    'am_rt_factory_address_component_names',
    'factory_address_component_types'
  ],
  'Factories.Addresses.Components.Types': [
    'am_rt_factory_address_component_types',
    'factory_address_component_types',
    'Component types'
  ],
  'Factories.Addresses.Locations': [
    'am_rt_factory_address_locations',
    'factory_address_types',
    'factory_address_locations'
  ],
  'Factories.Addresses.Types': ['am_rt_factory_address_types', 'factory_address_types'],
  'Factories.Factories': ['valueSelect', 'am_rt_factories', 'factories', 'Factories'],
  'Factories.Features.Features.Feature #1': ['am_rt_factory_indicators', 'factory_indicator_types'],
  'Factories.Features.Types': [
    'am_rt_factory_indicator_types',
    'factory_indicator_types',
    'Features'
  ],
  features: ['section'],
  Fuel: ['valueSelect', 'am_rt_fuel_types', 'fuel_types', 'Fuel types'],
  'Fuel emission standards': [
    'valueSelect',
    'am_rt_fuel_emission_standards',
    'fuel_emission_standards',
    'Emission standards'
  ],
  Gearboxes: ['valueSelect', 'am_rt_gearboxes', 'gearboxes', 'Gearboxes'],
  identifiers: ['section'],
  'Manufacturers.Manufacturers': [
    'valueSelect',
    'am_rt_manufacturers',
    'manufacturers',
    'Manufacturers'
  ],
  'Manufacturers.Model modifications': [
    'valueSelect',
    'am_rt_model_modifications',
    'model_modifications',
    'Model modifications'
  ],
  'Manufacturers.Models': ['valueSelect', 'am_rt_models', 'models', 'Models'],
  numberOfRecords: ['section'],
  Purposes: ['valueSelect', 'am_rt_purposes', 'purposes', 'Purposes'],
  specifications: ['section'],
  statuses: ['section'],
  'Steering systems': [
    'valueSelect',
    'am_rt_steering_systems',
    'steering_systems',
    'Steering systems'
  ],
  'Tires.Tire #1': {
    param: 'am_rt_tires[availability=][application_area=]',
    fields: [
      {
        type: 'select',
        paramPart: 'application_area=',
        filtersKey: 'tire_application_area',
        placeholderPart: 'Application area'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'tires',
        placeholderPart: 'Tires'
      }
    ]
  },
  types: ['section']
}
