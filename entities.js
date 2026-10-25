import companyUtil from '@/helpers/logic/util/company'
import memberUtil from '@/helpers/logic/util/member'

export default {
  allTypes: ['legal_entity', 'member', 'real_estate', 'share'],
  dashboardTypes: ['legal_entity', 'member'],
  accounting: {
    type: 'accounting',
    types: 'accounting',
    searchHref: 'accounting',
    getItems: 'getAccounting',
    getID: (item) => item.accounting.id,
    pluralize: (isMulti = true) => (isMulti ? 'Accounting' : 'Accounting'),
    profileHref: () => ''
  },
  facility: {
    type: 'facility',
    types: 'facilities',
    searchHref: 'facilities',
    getItems: 'getFacilities',
    getID: (item) => item.facilities.id,
    pluralize: (isMulti = true) => (isMulti ? 'Facilities' : 'facility'),
    profileHref: () => ''
  },
  transaction: {
    type: 'transaction',
    types: 'transactions',
    searchHref: 'transactions',
    getItems: 'getTransactions',
    getID: (item) => item.transactions.id,
    pluralize: (isMulti = true) => (isMulti ? 'Transactions' : 'Transaction'),
    profileHref: () => ''
  },
  permit: {
    type: 'permit',
    types: 'permits',
    searchHref: 'permits',
    getItems: 'getPermits',
    getID: (item) => item.permits.id,
    pluralize: (isMulti = true) => (isMulti ? 'Permits' : 'Permit'),
    profileHref: () => ''
  },
  violation: {
    type: 'violation',
    types: 'violations',
    searchHref: 'violations',
    getItems: 'getViolations',
    getID: (item) => item.violations.id,
    pluralize: (isMulti = true) => (isMulti ? 'Violations' : 'Violation'),
    profileHref: () => ''
  },
  inspection: {
    type: 'inspection',
    types: 'inspections',
    searchHref: 'inspections',
    getItems: 'getInspections',
    getID: (item) => item.inspections.id,
    pluralize: (isMulti = true) => (isMulti ? 'Inspections' : 'Inspection'),
    profileHref: () => ''
  },
  mergers_and_acquisitions: {
    type: 'mergers_and_acquisitions',
    types: 'mergers_and_acquisitions',
    searchHref: 'mergers-and-acquisitions',
    getItems: 'getMergersAndAcquisitions',
    getID: (item) => item.mergers_and_acquisitions.id,
    pluralize: (isMulti = true) =>
      isMulti ? 'Mergers and acquisitions' : 'Mergers and acquisitions',
    profileHref: () => ''
  },
  legal_entity: {
    type: 'legal_entity',
    types: 'legal_entities',
    searchHref: 'companies',
    getItems: 'getLegalEntities',
    getID: (item) => item.legal_entities.id,
    pluralize: (isMulti = true) => (isMulti ? 'Companies' : 'Company'),
    profileHref: (item) => companyUtil.getProfileHref(item)
  },
  member: {
    type: 'member',
    types: 'members',
    searchHref: 'connections',
    getItems: 'getMembers',
    getID: (item) => item.members.id,
    pluralize: (isMulti = true) => (isMulti ? 'Members' : 'Member'),
    profileHref: (item) => memberUtil.getProfileHref(item)
  },
  real_estate: {
    type: 'real_estate',
    types: 'real estate',
    searchHref: 'real estate',
    getItems: 'getRealEstate',
    getId: (item) => item.real_estate.real_estate.id,
    pluralize: (isMulti = true) => 'Real estate',
    profileHref: (item) =>
      `/real-estate/details/${item.real_estate.real_estate.original_identification_number}/`
  },
  share: {
    type: 'share',
    types: 'shares',
    searchHref: 'shares',
    getItems: 'getShares',
    getID: (item) => item.id,
    pluralize: (isMulti = true) => (isMulti ? 'Shares' : 'Share'),
    profileHref: () => ''
  }
}
