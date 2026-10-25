import addresses from './legal-entity/config/basic-data/addresses'
import dates from './legal-entity/config/basic-data/dates'
import employees from './legal-entity/config/basic-data/employees'
import features from './legal-entity/config/basic-data/features'
import industries from './legal-entity/config/basic-data/industries'
import names from './legal-entity/config/basic-data/names'
import size from './legal-entity/config/basic-data/size'
import statuses from './legal-entity/config/basic-data/statuses'
import contacts from './legal-entity/config/contacts'
import documents from './legal-entity/config/documents'
import events from './legal-entity/config/events'
import capital from './legal-entity/config/capital'
import identifiers from './legal-entity/config/identifiers'
import members from './legal-entity/config/members'
import mergersAndAcquisitions from './legal-entity/config/mergers-and-acquisitions'
import balanceSheet from './legal-entity/config/balance-sheet'
import realEstate from './legal-entity/config/assets/real-estate'
import taxes from './legal-entity/config/taxes'
import facilities from './legal-entity/config/facilities'
import permits from './legal-entity/config/permits/permits'
import licenses from './legal-entity/config/permits/licenses'
import branches from './legal-entity/config/branches'
import bankAccounts from './legal-entity/config/bank-accounts'
import productsAndServices from './legal-entity/config/products-and-services'
import liabilities from './legal-entity/config/liabilities'
import inspections from './legal-entity/config/inspections/inspections'
import violations from './legal-entity/config/inspections/violations'
import contracts from './legal-entity/config/transactions/contracts'
import contributions from './legal-entity/config/transactions/contributions'
import grants from './legal-entity/config/transactions/grants'
import insurance from './legal-entity/config/transactions/insurance'
import loans from './legal-entity/config/transactions/loans'
import payments from './legal-entity/config/transactions/payments'

const config = {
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
  members,
  mergersAndAcquisitions,
  balanceSheet,
  realEstate,
  taxes,
  facilities,
  permits,
  licenses,
  branches,
  bankAccounts,
  productsAndServices,
  liabilities,
  inspections,
  violations,
  contracts,
  contributions,
  grants,
  insurance,
  loans,
  payments
}

export default (profile, store) => {
  const result = []
  const {
    addresses,
    dates,
    employees_number,
    indicators,
    industries,
    names,
    statuses,
    types_by_size
  } = profile.legal_entities
  const {
    contacts,
    documents,
    events,
    shares,
    identifiers,
    members,
    mergers_and_acquisitions,
    real_estate,
    accounting,
    taxes,
    facilities,
    permits,
    branches,
    bank_accounts,
    products_and_services,
    liabilities,
    inspections_and_violations,
    transactions
  } = profile

  if (addresses) result.push(config.addresses(addresses))
  if (dates) result.push(config.dates(dates))
  if (employees_number) result.push(config.employees(employees_number))
  if (indicators) result.push(config.features(indicators))
  if (industries) result.push(config.industries(industries, store))
  if (names) result.push(config.names(names))
  if (types_by_size) result.push(config.size(types_by_size))
  if (statuses) result.push(config.statuses(statuses))

  if (contacts) result.push(config.contacts(contacts))
  if (shares) result.push(config.capital(shares))
  if (documents) result.push(config.documents(documents))
  if (events) result.push(config.events(events))
  if (identifiers) result.push(config.identifiers(identifiers))
  if (members) result.push(config.members(members))
  if (mergers_and_acquisitions) result.push(config.mergersAndAcquisitions(mergers_and_acquisitions))
  if (accounting) result.push(config.balanceSheet(accounting))
  if (real_estate) result.push(config.realEstate(real_estate))
  if (taxes) result.push(config.taxes(taxes))
  if (facilities) result.push(config.facilities(facilities))
  if (bank_accounts) result.push(config.bankAccounts(bank_accounts))
  if (branches) result.push(config.branches(branches))
  if (products_and_services) {
    // TODO
    result.push(config.productsAndServices(products_and_services))
  }
  if (liabilities) result.push(config.liabilities(liabilities))
  if (permits) {
    const permitsData = permits.filter((a) => a.type === 'permit')
    const licenses = permits.filter((a) => a.type === 'license')
    if (permitsData.length) result.push(config.permits(permitsData))
    if (licenses.length) result.push(config.licenses(licenses))
  }
  if (inspections_and_violations) {
    const inspections = inspections_and_violations.filter((a) => a.type === 'inspection')
    const violations = inspections_and_violations.filter((a) => a.type === 'violation')
    if (inspections.length) result.push(config.inspections(inspections))
    if (violations.length) result.push(config.violations(violations))
  }
  if (transactions) {
    const contracts = transactions.filter((a) => a.type === 'contract')
    const contributions = transactions.filter((a) => a.type === 'campaign_contribution')
    const grants = transactions.filter((a) => a.type === 'grant')
    const insurance = transactions.filter((a) => a.type === 'insurance')
    const loans = transactions.filter((a) => a.type === 'loan')
    const payments = transactions.filter((a) => a.type === 'one_time_payment')
    if (contracts.length) result.push(config.contracts(contracts))
    if (contributions.length) result.push(config.contributions(contributions))
    if (grants.length) result.push(config.grants(grants))
    if (insurance.length) result.push(config.insurance(insurance))
    if (loans.length) result.push(config.loans(loans))
    if (payments.length) result.push(config.payments(payments))
  }

  return result
}
