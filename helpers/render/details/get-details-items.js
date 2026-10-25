// import loans from './legal-entity/config/transactions/loans'
// import payments from './legal-entity/config/transactions/payments'

const config = {
  contacts: () => import('./legal-entity/config/contacts'),
  documents: () => import('./legal-entity/config/documents'),
  events: () => import('./legal-entity/config/events'),
  shares: () => import('./legal-entity/config/capital'),
  identifiers: () => import('./legal-entity/config/identifiers'),
  members: () => import('./legal-entity/config/members'),
  mergers_and_acquisitions: () => import('./legal-entity/config/mergers-and-acquisitions'),
  accounting: () => import('./legal-entity/config/balance-sheet'),
  real_estate: () => import('./legal-entity/config/assets/real-estate'),
  taxes: () => import('./legal-entity/config/taxes'),
  facilities: () => import('./legal-entity/config/facilities'),
  permits: () => import('./legal-entity/config/permits/permits'),
  license: () => import('./legal-entity/config/permits/licenses'),
  branches: () => import('./legal-entity/config/branches'),
  bank_accounts: () => import('./legal-entity/config/bank-accounts'),
  products_and_services: () => import('./legal-entity/config/products-and-services'),
  liabilities: () => import('./legal-entity/config/liabilities'),
  inspection: () => import('./legal-entity/config/inspections/inspections'),
  // violations: () => import('./legal-entity/config/inspections/violations'),
  contract: () => import('./legal-entity/config/transactions/contracts'),
  contributions: () => import('./legal-entity/config/transactions/contributions'),
  grants: () => import('./legal-entity/config/transactions/grants'),
  insurance: () => import('./legal-entity/config/transactions/insurance'),
  loans: () => import('./legal-entity/config/transactions/loans'),
  payments: () => import('./legal-entity/config/transactions/payments')
}

export default async (profile, { type, subtype }) => {
  let result = []

  if (config[type]) {
    let data = profile[type]
    if (subtype) data = data.filter((a) => a.type === subtype)
    const proceedData = await config[subtype || type]().then((r) => r.default || r)
    result = proceedData(data)
  }

  return result
}
