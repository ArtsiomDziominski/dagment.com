export default {
  addresses: ['section'],
  amount: ['section'],
  data: ['section', { type: 'aircraft' }],
  dates: ['section'],
  'Engines.Manufacturers': [
    'valueSelect',
    'ac_ac_engine_manufacturers',
    'engine_manufacturers',
    'Manufacturers'
  ],
  'Engines.Models': ['valueSelect', 'ac_ac_engine_models', 'engine_models', 'Models'],
  'Engines.Types': ['ac_ac_engine_types', 'engine_types', 'Engine types'],
  features: ['section'],
  Fuel: ['valueSelect', 'ac_ac_fuel_types', 'fuel_types', 'Fuel types'],
  identifiers: ['section'],
  'Landing types': ['valueSelect', 'ac_ac_landing_types', 'landing_types', 'Landing types'],
  'Manufacturers.Manufacturers': [
    'valueSelect',
    'ac_ac_manufacturers',
    'manufacturers',
    'Manufacturers'
  ],
  'Manufacturers.Model modifications': [
    'valueSelect',
    'ac_ac_model_modifications',
    'model_modifications',
    'Model modifications'
  ],
  'Manufacturers.Models': ['valueSelect', 'ac_ac_models', 'models', 'Models'],
  numberOfRecords: ['section'],
  'Propellers.Manufacturers': [
    'valueSelect',
    'ac_ac_propeller_manufacturers',
    'propeller_manufacturers',
    'Manufacturers'
  ],
  'Propellers.Models': ['valueSelect', 'ac_ac_propeller_models', 'propeller_models', 'Models'],
  'Propellers.Types': ['ac_ac_propeller_types', 'propeller_types', 'Propeller types'],
  Purposes: ['valueSelect', 'ac_ac_purposes', 'purposes', 'Purposes'],
  specifications: ['section'],
  statuses: ['section'],
  types: ['section']
}
