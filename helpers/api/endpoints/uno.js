export default {
  BASE_URL: 'https://api.kitnum.com/v1',
  endpoints: {
    getLocations: '/locations',
    getLocationsTypes: '/locations/types',
    getIndustries: '/business/industries',
    getLegalEntitiesTypes: '/business/legal_entities/types',
    getLegalEntitiesSizes: '/business/legal_entities/types_by_size',
    getLegalEntitiesStatuses: '/business/legal_entities/statuses',
    getLegalEntitiesEmployees: '/business/legal_entities/employees',
    getMeasures: '/common/measures',
    getCurrencies: '/common/currencies',
    getTypes: '/real_estate/types',
    getClasses: '/real_estate/classes',
    getLandUses: '/real_estate/land_use',
    getLandTypes: '/real_estate/land_types',
    getCategories: '/real_estate/categories',
    getPropertyUses: '/real_estate/property_use',
    getNeighborhoods: '/real_estate/neighborhoods',
    getLanguages: '/languages',
    getClimateTypes: '/climate_types',
    getClimateFuelTypes: '/climate_fuel_types',
    getBuildingMaterialTypes: '/building_material_types'
  }
}
