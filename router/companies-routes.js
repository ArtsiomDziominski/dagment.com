import CompaniesFeatures from '@/pages/entities/companies/features.vue'
import CompaniesSizes from '@/pages/entities/companies/sizes.vue'
import CompaniesJurisdictions from '@/pages/entities/companies/jurisdictions.vue'
import CompaniesIndustries from '@/pages/entities/companies/industries.vue'
import CompaniesIndustriesUri from '@/pages/entities/companies/industries-uri.vue'

import Search from '@/pages/entities/search/search.vue'
import Details from '@/pages/details/details.vue'

import BulkDataExport from '@/pages/entities/bulk-data-export.vue'
import TableSettings from '@/pages/entities/table-settings.vue'
import Comparison from '@/pages/entities/comparison/comparison.vue'

import EntitiesLists from '@/pages/entities/lists/lists.vue'
import EntitiesListsNumber from '@/pages/entities/lists/lists-number.vue'
import EntitiesTrackingUpdates from '@/pages/entities/tracking/tracking-updates.vue'

import EntitiesNewTracking from '@/pages/entities/tracking/new/new-tracking.vue'
import EntitiesNewTrackingAdd from '@/pages/entities/tracking/new/new-tracking-add.vue'
import EntitiesNewTrackingEdit from '@/pages/entities/tracking/new/new-tracking-edit.vue'

import EntitiesTrackingUpdatesReports from '@/pages/entities/tracking/reports/tracking-updates-reports.vue'
import EntitiesTrackingNewReports from '@/pages/entities/tracking/reports/tracking-new-reports.vue'

import EntitiesHistoryBrowsing from '@/pages/entities/history/history-browsing.vue'
import EntitiesHistorySearch from '@/pages/entities/history/history-search.vue'

// prettier-ignore
// TODO: rework, '/companies/search/f' must be separate
const searchPages = {
  '/companies/':'/companies/',
  '/companies/search/':'/companies/search/',
  '/companies/search/f/address-{location_uri}-{location_id}-industry-{industry_uri}-{industry_id}/': '/companies/search/f/address-:jurisdictionUri-industry-:industryUri/',
  '/companies/search/f/address-{location_uri}-{location_id}/': '/companies/search/f/address-:jurisdictionUri/',
  '/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}-address-{location_uri}-{location_id}/': '/companies/search/f/employees-:employeesNumberUri-industry-:industryUri-address-:jurisdictionUri/',
  '/companies/search/f/employees-{employees_number_uri}-industry-{industry_uri}-{industry_id}/': '/companies/search/f/employees-:employeesNumberUri-industry-:industryUri/',
  '/companies/search/f/employees-{employees_number_uri}-address-{location_uri}-{location_id}/': '/companies/search/f/employees-:employeesNumberUri-address-:jurisdictionUri/',
  '/companies/search/f/employees-{employees_number_uri}/': '/companies/search/f/employees-:employeesNumberUri/',
  '/companies/search/f/indicator-{indicator_uri}-address-{location_uri}-{location_id}/': '/companies/search/f/indicator-:indicatorUri-address-:jurisdictionUri/',
  '/companies/search/f/indicator-{indicator_uri}/': '/companies/search/f/indicator-:indicatorUri/',
  '/companies/search/f/newly-registered-{n}-days-address-{location_uri}-{location_id}/': '/companies/search/f/newly-registered-:daysUri-days-address-:jurisdictionUri/',
  '/companies/search/f/newly-registered-{n}-days/': '/companies/search/f/newly-registered-:daysUri-days/',
  '/companies/search/f/size-{size_uri}-address-{location_uri}-{location_id}/': '/companies/search/f/size-:sizeUri-address-:jurisdictionUri/',
  '/companies/search/f/size-{size_uri}/': '/companies/search/f/size-:sizeUri/',
  '/companies/search/f/jurisdiction-{location_uri}-{location_id}/': '/companies/search/f/jurisdiction-:jurisdictionUri/',
  '/companies/search/f/industry-{industry_uri}-{industry_id}/': '/companies/search/f/industry-:industryUri/',
  '/companies/search/f/kind-{kind_uri}-{kind_id}-address-{location_uri}-{location_id}/': '/companies/search/f/kind-:kindUri-address-:jurisdictionUri/',
  '/companies/search/f/kind-{kind_uri}-{kind_id}/': '/companies/search/f/kind-:kindUri/',
}

export default [
  ...Object.entries(searchPages).map(([name, path]) => ({ path, component: Search, name })),
  {
    path: '/companies/indicators/',
    component: CompaniesFeatures,
    name: 'companies-indicators-index'
  },
  {
    path: '/companies/search/sizes/',
    component: CompaniesSizes,
    name: 'companies-sizes'
  },
  {
    path: '/companies/directories/jurisdictions/',
    component: CompaniesJurisdictions,
    name: '/companies/directories/jurisdictions/'
  },
  {
    path: '/companies/directories/industries/',
    component: CompaniesIndustries,
    name: '/companies/directories/industries/'
  },
  {
    path: '/companies/directories/industries/f/:industryUri/',
    component: CompaniesIndustriesUri,
    name: '/companies/directories/industries/f/{industry_uri}-{industry_id}/'
  },
  {
    path: '/companies/lists/',
    component: EntitiesLists,
    name: '/companies/lists/'
  },
  {
    path: '/companies/lists/:number/',
    component: EntitiesListsNumber,
    name: '/companies/lists/{list_number}/'
  },
  {
    path: '/companies/monitoring/updates/',
    component: EntitiesTrackingUpdates,
    name: '/companies/monitoring/updates/'
  },
  {
    path: '/companies/monitoring/updates/reports/',
    component: EntitiesTrackingUpdatesReports,
    name: '/companies/monitoring/updates/reports/'
  },
  {
    path: '/companies/monitoring/new/reports/',
    component: EntitiesTrackingNewReports,
    name: '/companies/monitoring/new/reports/'
  },
  {
    path: '/companies/monitoring/new/',
    component: EntitiesNewTracking,
    name: '/companies/monitoring/new/'
  },
  {
    path: '/companies/monitoring/new/add/',
    component: EntitiesNewTrackingAdd,
    name: '/companies/monitoring/new/add/'
  },
  {
    path: '/companies/monitoring/new/edit/:number/',
    component: EntitiesNewTrackingEdit,
    name: '/companies/monitoring/new/edit/{tracking_number}/'
  },
  {
    path: '/companies/history/browsing/',
    component: EntitiesHistoryBrowsing,
    name: '/companies/history/browsing/'
  },
  {
    path: '/companies/history/search/',
    component: EntitiesHistorySearch,
    name: '/companies/history/search/'
  },
  {
    path: '/companies/export/',
    component: BulkDataExport,
    name: '/companies/export/'
  },
  {
    path: '/companies/settings/',
    component: TableSettings,
    name: '/companies/settings/'
  },
  {
    path: '/companies/comparison/',
    component: Comparison,
    name: '/companies/comparison/'
  },
  {
    path: '/companies/details/:uri/',
    component: Details,
    name: '/companies/details/{company_uri}/'
    // children: [
    //   {
    //     path: '',
    //     component: DetailsInner,
    //     name: 'companies-details-index'
    //   },
    //   {
    //     path: 'address-history/',
    //     component: CompaniesDetailsAddressHistory,
    //     name: 'companies-details-address-history'
    //   },
    //   {
    //     path: 'employees-history/',
    //     component: CompaniesDetailsEmployeesHistory,
    //     name: 'companies-details-employees-history'
    //   },
    //   {
    //     path: 'industry-history/',
    //     component: CompaniesDetailsIndustryHistory,
    //     name: 'companies-details-industry-history'
    //   },
    //   {
    //     path: 'name-history/',
    //     component: CompaniesDetailsNameHistory,
    //     name: 'companies-details-name-history'
    //   },
    //   {
    //     path: 'status-history/',
    //     component: CompaniesDetailsStatusHistory,
    //     name: 'companies-details-status-history'
    //   }
    // ]
  }
]
