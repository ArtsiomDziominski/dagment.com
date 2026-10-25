import hero from './legal-entity/render/hero'
import addresses from './legal-entity/render/basic-data/addresses'
import dates from './legal-entity/render/basic-data/dates'
import employees from './legal-entity/render/basic-data/employees'
import features from './legal-entity/render/basic-data/features'
import industries from './legal-entity/render/basic-data/industries'
import names from './legal-entity/render/basic-data/names'
import size from './legal-entity/render/basic-data/size'
import statuses from './legal-entity/render/basic-data/statuses'
import contacts from './legal-entity/render/contacts'
import documents from './legal-entity/render/documents'
import events from './legal-entity/render/events'
import capital from './legal-entity/render/capital'
import identifiers from './legal-entity/render/identifiers'
import connections from './legal-entity/render/members'
import mergersAndAcquisitions from './legal-entity/render/mergers-and-acquisitions'
import balanceSheet from './legal-entity/render/balance-sheet'
import realEstate from './legal-entity/render/assets/real-estate'
import taxes from './legal-entity/render/taxes'
import facilities from './legal-entity/render/facilities'
import permits from './legal-entity/render/permits'
import branches from './legal-entity/render/branches'
import bankAccounts from './legal-entity/render/bank-accounts'
import productsAndServices from './legal-entity/render/products-and-services'
import liabilities from './legal-entity/render/liabilities'
import inspections from './legal-entity/render/inspections/inspections'
import violations from './legal-entity/render/inspections/violations'
import contracts from './legal-entity/render/transactions/contracts'
import contributions from './legal-entity/render/transactions/contributions'
import grants from './legal-entity/render/transactions/grants'
import insurance from './legal-entity/render/transactions/insurance'
// import loans from './legal-entity/render/transactions/loans'
// import payments from './legal-entity/render/transactions/payments'

export default {
  hero,
  addresses,
  dates,
  employees,
  features,
  industries,
  names,
  size,
  statuses,
  contacts,
  documents,
  events,
  capital,
  identifiers,
  connections,
  'mergers and acquisitions': mergersAndAcquisitions,
  'balance sheet': balanceSheet,
  'real estate': realEstate,
  taxes,
  facilities,
  permits,
  licenses: permits,
  branches,
  'bank accounts': bankAccounts,
  products: productsAndServices,
  liabilities,
  inspections,
  violations,
  contracts,
  contributions,
  grants,
  insurance,
  // loans,
  // payments
}
