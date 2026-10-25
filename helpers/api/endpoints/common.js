export default {
  BASE_URL: '__api_url__',
  endpoints: {
    getAccounting: '/site/data/v1/accounting',
    getFacilities: '/site/data/v1/facilities',
    getTransactions: '/site/data/v1/transactions',
    getPermits: '/site/data/v1/permits',
    getInspectionsViolations: '/site/data/v1/inspections_and_violations',
    getMergersAndAcquisitions: '/site/data/v1/mergers_and_acquisitions',
    getLegalEntities: '/site/data/v1/legal_entities',
    getLegalEntitiesFilters: '/site/data/v1/legal_entities/filters',
    getLegalEntitiesStatistics: '/site/data/v1/legal_entities/statistics',
    getMembers: '/site/data/v1/members',
    getRealEstate: '/site/data/v1/real_estate',
    getShares: '/data_import_shares/api/v1/shares',
    getDateTypes: '/site/data/v1/date_types'
  }
}
