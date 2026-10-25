export default {
  addresses: ['section'],
  Categories: ['valueSelect', 're_re_categories', 'categories', 'Categories'],
  Classes: ['valueSelect', 're_re_classes', 'classes', 'Classes'],
  data: ['section', { type: 'real_estate' }],
  dataSource: ['section'],
  dates: ['section'],
  'Districts.Districts.District #1': {
    param: 're_re_special_districts[availability=][type=]',
    fields: [
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'special_district_types',
        placeholderPart: 'District types'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'special_districts',
        placeholderPart: 'Districts'
      }
    ]
  },
  'Districts.Types': ['re_re_special_district_types', 'special_district_types', 'District types'],
  'Features.Data.Data': [
    'selectStartsWithValueInput',
    're_re_real_estate_indicator_data',
    'real_estate_indicator_data_types',
    'Data types'
  ],
  'Features.Data.Types': [
    're_re_real_estate_indicator_data_types',
    'real_estate_indicator_data_types',
    'Data types'
  ],
  'Features.Features.Feature #1': ['re_re_real_estate_indicators', 'real_estate_indicator_types'],
  'Features.Types': [
    're_re_real_estate_indicator_types',
    'real_estate_indicator_types',
    'Features'
  ],
  identifiers: ['section'],
  jurisdictions: ['section', { type: 'real_estate_registry_locations' }],
  'Land.Subdivisions': ['valueSelect', 're_re_subdivisions', 'subdivisions', 'Subdivisions'],
  'Land.Types': ['re_re_land_types', 'land_types', 'Land types'],
  'Land.Use': ['valueSelect', 're_re_land_use', 'land_use', 'Land use'],
  'Land.Zoning': ['valueSelect', 're_re_land_zoning', 'land_zoning', 'Land zoning'],
  numberOfRecords: ['section'],
  'Objects.Basement types': [
    'valueSelect',
    're_re_basement_types',
    'basement_types',
    'Basement types'
  ],
  'Objects.Building conditions': [
    'valueSelect',
    're_re_building_condition_types',
    'building_condition_types',
    'Building conditions'
  ],
  'Objects.Building materials.Application area': [
    'valueSelect',
    're_re_building_materials_application_area',
    'building_materials_application_area',
    'Application area'
  ],
  'Objects.Building materials.Building materials.Building material #1': {
    param: 're_re_building_materials[availability=][application_area=]',
    fields: [
      {
        type: 'select',
        paramPart: 'application_area=',
        filtersKey: 'building_materials_application_area',
        placeholderPart: 'Application area'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'building_materials',
        placeholderPart: 'Building materials'
      }
    ]
  },
  'Objects.Building quality': [
    'valueSelect',
    're_re_building_quality_types',
    'building_quality_types',
    'Building quality'
  ],
  'Objects.Building types': [
    'valueSelect',
    're_re_building_types',
    'building_types',
    'Building types'
  ],
  'Objects.Climate.Fuel.Fuel.Fuel #1': {
    param: 're_re_climate_fuel[availability=][type=]',
    fields: [
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'climate_fuel_types',
        placeholderPart: 'Climate types'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'climate_fuel',
        placeholderPart: 'Fuel'
      }
    ]
  },
  'Objects.Climate.Fuel.Types': ['re_re_climate_fuel_types', 'climate_fuel_types', 'Climate types'],
  'Objects.Climate.Methods.Methods.Method #1': {
    param: 're_re_climate_types[availability=][type=]',
    fields: [
      {
        type: 'select',
        paramPart: 'type=',
        filtersKey: 'climate_types_types',
        placeholderPart: 'Climate types'
      },
      {
        type: 'select',
        paramPart: 'value',
        filtersKey: 'climate_types',
        placeholderPart: 'Methods'
      }
    ]
  },
  'Objects.Climate.Methods.Types': [
    're_re_climate_types_types',
    'climate_types_types',
    'Climate types'
  ],
  'Objects.Data.Data': [
    'selectStartsWithValueInput',
    're_re_object_data',
    'object_data_types',
    'Data types'
  ],
  'Objects.Data.Types': ['re_re_object_data_types', 'object_data_types', 'Data types'],
  'Objects.Dates.Dates.Date #1': ['re_re_object', 'object_date_types'],
  'Objects.Dates.Types': ['re_re_object_date_types', 'object_date_types', 'Date types'],
  'Objects.Features.Data.Data': [
    'selectStartsWithValueInput',
    're_re_object_indicator_data',
    'object_indicator_data_types',
    'Data types'
  ],
  'Objects.Features.Data.Types': [
    're_re_object_indicator_data_types',
    'object_indicator_data_types',
    'Data types'
  ],
  'Objects.Features.Features.Feature #1': ['re_re_object_indicators', 'object_indicator_types'],
  'Objects.Features.Types': ['re_re_object_indicator_types', 'object_indicator_types', 'Features'],
  'Objects.Garage types': ['valueSelect', 're_re_garage_types', 'garage_types', 'Garage types'],
  'Objects.Roof types': ['valueSelect', 're_re_roof_types', 'roof_types', 'Roof types'],
  'Objects.Rooms.Data.Data': [
    'selectStartsWithValueInput',
    're_re_room_data',
    'room_data_types',
    'Data types'
  ],
  'Objects.Rooms.Data.Types': ['re_re_room_data_types', 'room_data_types', 'Data types'],
  'Objects.Rooms.Features.Data.Data': [
    'selectStartsWithValueInput',
    're_re_room_indicator_data',
    'room_indicator_data_types',
    'Data types'
  ],
  'Objects.Rooms.Features.Data.Types': [
    're_re_room_indicator_data_types',
    'room_indicator_data_types',
    'Data types'
  ],
  'Objects.Rooms.Features.Features.Feature #1': ['re_re_room_indicators', 'room_indicator_types'],
  'Objects.Rooms.Features.Types': [
    're_re_room_indicator_types',
    'room_indicator_types',
    'Features'
  ],
  'Objects.Rooms.Specifications.Data.Data': [
    'selectStartsWithValueInput',
    're_re_room_specification_data',
    'room_specification_data_types',
    'Data types'
  ],
  'Objects.Rooms.Specifications.Data.Types': [
    're_re_room_specification_data_types',
    'room_specification_data_types',
    'Data types'
  ],
  'Objects.Rooms.Specifications.Measures': [
    'valueSelect',
    're_re_room_specification_measures',
    'room_specification_measures',
    'Measures'
  ],
  'Objects.Rooms.Specifications.Specifications.Specification #1': [
    're_re_room_specifications',
    'room_specification_types',
    'room_specification_measures'
  ],
  'Objects.Rooms.Specifications.Types': [
    're_re_room_specification_types',
    'room_specification_types',
    'Types'
  ],
  'Objects.Rooms.Types': ['re_re_room_types', 'room_types', 'Room types'],
  'Objects.Specifications.Data.Data': [
    'selectStartsWithValueInput',
    're_re_object_specification_data',
    'object_specification_data_types',
    'Data types'
  ],
  'Objects.Specifications.Data.Types': [
    're_re_object_specification_data_types',
    'object_specification_data_types',
    'Data types'
  ],
  'Objects.Specifications.Measures': [
    'valueSelect',
    're_re_object_specification_measures',
    'object_specification_measures',
    'Measures'
  ],
  'Objects.Specifications.Specifications.Specification #1': [
    're_re_object_specifications',
    'object_specification_types',
    'object_specification_measures'
  ],
  'Objects.Specifications.Types': [
    're_re_object_specification_types',
    'object_specification_types',
    'Types'
  ],
  'Objects.Types': ['re_re_object_types', 'object_types', 'Object types'],
  'Property use': ['valueSelect', 're_re_property_use', 'property_use', 'Property use'],
  'Specifications.Data.Data': [
    'selectStartsWithValueInput',
    're_re_real_estate_specification_data',
    'real_estate_specification_data_types',
    'Data types'
  ],
  'Specifications.Data.Types': [
    're_re_real_estate_specification_data_types',
    'real_estate_specification_data_types',
    'Data types'
  ],
  'Specifications.Measures': [
    'valueSelect',
    're_re_real_estate_specification_measures',
    'real_estate_specification_measures',
    'Measures'
  ],
  'Specifications.Specifications.Specification #1': [
    're_re_real_estate_specifications',
    'real_estate_specification_types',
    'real_estate_specification_measures'
  ],
  'Specifications.Types': [
    're_re_real_estate_specification_types',
    'real_estate_specification_types',
    'Types'
  ],
  types: ['section'],
  'Water frontages': ['valueSelect', 're_re_water_frontages', 'water_frontages', 'Water frontages']
}
