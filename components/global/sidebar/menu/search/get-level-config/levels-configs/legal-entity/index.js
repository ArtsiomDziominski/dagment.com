// Assets
import DomainNames from './assets/domain-names'
import IndustrialDesigns from './assets/intellectual-property/industrial-designs'
import Patents from './assets/intellectual-property/patents'
import Trademarks from './assets/intellectual-property/trademarks'
import PlantVarietyRights from './assets/intellectual-property/plant-variety-rights'
import RealEstate from './assets/real-estate/real-estate'
import Sales from './assets/real-estate/sales'
import AssessedValues from './assets/real-estate/assessed-values'
import RealEstateMembers from './assets/real-estate/members'
import Permits from './assets/real-estate/permits'
import Aircrafts from './assets/transport/aircrafts/aircrafts'
import AircraftsMembers from './assets/transport/aircrafts/members'
import MotorVehicles from './assets/transport/motor-vehicles/motor-vehicles'
import MotorVehiclesCommercialUse from './assets/transport/motor-vehicles/commercial-use'
import MotorVehiclesMembers from './assets/transport/motor-vehicles/members'
import MotorVehiclesOdometerReading from './assets/transport/motor-vehicles/odometer-reading'
import MotorVehiclesRecalls from './assets/transport/motor-vehicles/recalls'
import MotorVehiclesRelocations from './assets/transport/motor-vehicles/relocations'
import MotorVehiclesRoadAccidents from './assets/transport/motor-vehicles/road-accidents'
import MotorVehiclesSales from './assets/transport/motor-vehicles/sales'
import MotorVehiclesThefts from './assets/transport/motor-vehicles/thefts'
import MotorVehiclesUncalimetMotorVehicles from './assets/transport/motor-vehicles/unclaimed-motor-vehicles'
import MotorVehiclesVehicleInspections from './assets/transport/motor-vehicles/vehicle-inspections'
import Vessels from './assets/transport/vessels/vessels'
import VesselsMembers from './assets/transport/vessels/members'

// Others
import Accounting from './accounting'
import BankAccounts from './bank-accounts'
import BasicData from './basic-data'
import BranchesAndOffices from './branches-and-offices'
import Capital from './capital'
import Contacts from './contacts'
import Facilities from './facilities'
import Identifiers from './identifiers'
import InspectionsAndViolations from './inspections-and-violations'
import Liabilities from './liabilities'
import Connections from './members'
import MergersAndAcquisitions from './mergers-and-acquisitions'
import PermitsAndLicenses from './permits-and-licenses'
import ProductsAndServices from './products-and-services'
import Registers from './registers'
import Taxes from './taxes'
import Transactions from './transactions'

export default {
  // Assets
  'Assets.Domain names': DomainNames,
  'Assets.Intellectual property.Industrial designs': IndustrialDesigns,
  'Assets.Intellectual property.Patents': Patents,
  'Assets.Intellectual property.Plant variety rights': PlantVarietyRights,
  'Assets.Intellectual property.Trademarks': Trademarks,
  'Assets.Real estate.Assessed values': AssessedValues,
  'Assets.Real estate.Connections': RealEstateMembers,
  'Assets.Real estate.Permits': Permits,
  'Assets.Real estate.Real estate': RealEstate,
  'Assets.Real estate.Sales': Sales,
  'Assets.Transport.Aircraft.Aircraft': Aircrafts,
  'Assets.Transport.Aircraft.Connections': AircraftsMembers,
  'Assets.Transport.Motor vehicles.Commercial use': MotorVehiclesCommercialUse,
  'Assets.Transport.Motor vehicles.Connections': MotorVehiclesMembers,
  'Assets.Transport.Motor vehicles.Motor vehicles': MotorVehicles,
  'Assets.Transport.Motor vehicles.Odometer reading': MotorVehiclesOdometerReading,
  'Assets.Transport.Motor vehicles.Recalls': MotorVehiclesRecalls,
  'Assets.Transport.Motor vehicles.Relocations': MotorVehiclesRelocations,
  'Assets.Transport.Motor vehicles.Road accidents': MotorVehiclesRoadAccidents,
  'Assets.Transport.Motor vehicles.Sales': MotorVehiclesSales,
  'Assets.Transport.Motor vehicles.Thefts': MotorVehiclesThefts,
  'Assets.Transport.Motor vehicles.Unclaimed motor vehicles': MotorVehiclesUncalimetMotorVehicles,
  'Assets.Transport.Motor vehicles.Vehicle inspections': MotorVehiclesVehicleInspections,
  'Assets.Transport.Vessels.Vessels': Vessels,
  'Assets.Transport.Vessels.Connections': VesselsMembers,
  // Others
  'Bank accounts': BankAccounts,
  'Basic data': BasicData,
  'Branches and offices': BranchesAndOffices,
  'Inspections and violations': InspectionsAndViolations,
  'Mergers and acquisitions': MergersAndAcquisitions,
  'Permits and licenses': PermitsAndLicenses,
  'Products and services': ProductsAndServices,
  Accounting,
  Capital,
  Contacts,
  Facilities,
  Identifiers,
  Liabilities,
  Connections,
  Registers,
  Taxes,
  Transactions
}
