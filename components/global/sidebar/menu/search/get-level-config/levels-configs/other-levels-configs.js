import Accounting from './legal-entity/accounting'
import Facilities from './legal-entity/facilities'
import Transactions from './legal-entity/transactions'
import Permits from './legal-entity/permits-and-licenses'
import MergersAndAcquisitions from './legal-entity/mergers-and-acquisitions'
import InspectionsAndViolations from './legal-entity/inspections-and-violations'

export default {
  accounting: { Accounting },
  facility: { Facilities },
  transaction: { Transactions },
  permit: { Permits },
  violation: { 'Inspections and violations': InspectionsAndViolations },
  inspection: { 'Inspections and violations': InspectionsAndViolations },
  mergers_and_acquisitions: { 'Mergers and acquisitions': MergersAndAcquisitions }
}
