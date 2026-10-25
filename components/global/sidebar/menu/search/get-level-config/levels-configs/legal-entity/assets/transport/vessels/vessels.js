export default {
  addresses: ['section'],
  amount: ['section'],
  'Communication systems': {
    param: 've_mb_communication_details[availability=][accuracy=]',
    fields: ['startsWith', 'valueInput']
  },
  data: ['section', { type: 'vessel' }],
  dates: ['section'],
  'Engines.Manufacturers': [
    'valueSelect',
    've_mb_engine_manufacturers',
    'engine_manufacturers',
    'Manufacturers'
  ],
  'Engines.Models': ['valueSelect', 've_mb_engine_models', 'engine_models', 'Models'],
  Equipment: ['valueSelect', 've_mb_equipment', 'equipment', 'Equipment'],
  features: ['section'],
  'Fishing gear types': [
    'valueSelect',
    've_mb_fishing_gear_types',
    'fishing_gear_types',
    'Fishing gear types'
  ],
  'Forebody types': ['valueSelect', 've_mb_forebody_types', 'forebody_types', 'Forebody types'],
  'Freezer types': ['valueSelect', 've_mb_freezer_types', 'freezer_types', 'Freezer types'],
  Fuel: ['valueSelect', 've_mb_fuel_types', 'fuel_types', 'Fuel types'],
  'Hull.Configurations': [
    'valueSelect',
    've_mb_hull_configurations',
    'hull_configurations',
    'Hull configurations'
  ],
  'Hull.Materials': ['valueSelect', 've_mb_hull_materials', 'hull_materials', 'Materials'],
  'Hull.Shapes': ['valueSelect', 've_mb_hull_shapes', 'hull_shapes', 'Shapes'],
  identifiers: ['section'],
  'Manufacturers.Manufacturers': [
    'valueSelect',
    've_mb_manufacturers',
    'manufacturers',
    'Manufacturers'
  ],
  'Manufacturers.Model modifications': [
    'valueSelect',
    've_mb_model_modifications',
    'model_modifications',
    'Model modifications'
  ],
  'Manufacturers.Models': ['valueSelect', 've_mb_models', 'models', 'Models'],
  names: ['section', { addresses: true, dates: true }],
  numberOfRecords: ['section'],
  'Ports.Addresses.Components.Components.Component #1': [
    've_mb_port_address_component_names',
    'port_address_component_types'
  ],
  'Ports.Addresses.Components.Types': [
    've_mb_port_address_component_types',
    'port_address_component_types',
    'Component types'
  ],
  'Ports.Addresses.Locations': [
    've_mb_port_address_locations',
    'port_address_locations',
    'port_address_locations'
  ],
  'Ports.Addresses.Types': ['ve_mb_port_address_types', 'port_address_types'],
  'Ports.Features.Features.Feature #1': ['ve_mb_port_indicators', 'port_indicator_types'],
  'Ports.Features.Types': ['ve_mb_port_indicator_types', 'port_indicator_types', 'Features'],
  'Ports.Ports': ['valueSelect', 've_mb_ports', 'ports', 'Ports'],
  'Propulsion types': [
    'valueSelect',
    've_mb_propulsion_types',
    'propulsion_types',
    'Propulsion types'
  ],
  Purposes: ['valueSelect', 've_mb_purposes', 'purposes', 'Purposes'],
  'Shipyards.Addresses.Components.Components.Component #1': [
    've_mb_shipyard_address_component_names',
    'shipyard_address_component_types'
  ],
  'Shipyards.Addresses.Components.Types': [
    've_mb_shipyard_address_component_types',
    'shipyard_address_component_types',
    'Component types'
  ],
  'Shipyards.Addresses.Locations': [
    've_mb_shipyard_address_locations',
    'shipyard_address_locations',
    'shipyard_address_locations'
  ],
  'Shipyards.Addresses.Types': ['ve_mb_shipyard_address_types', 'shipyard_address_types'],
  'Shipyards.Shipyards': ['valueSelect', 've_mb_shipyards', 'shipyards', 'Shipyards'],
  specifications: ['section'],
  statuses: ['section'],
  types: ['section'],
  'VMS systems': ['valueSelect', 've_mb_vms_systems', 'vms_systems', 'VMS systems']
}
