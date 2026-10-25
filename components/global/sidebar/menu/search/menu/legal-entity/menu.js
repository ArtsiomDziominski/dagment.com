import config from './config'

const mainItems = [
  'Basic data',
  'Accounting',
  'Assets',
  'Bank accounts',
  'Branches and offices',
  'Capital',
  'Contacts',
  'Facilities',
  'Identifiers',
  'Inspections and violations',
  'Liabilities',
  'Connections',
  'Mergers and acquisitions',
  'Permits and licenses',
  'Products and services',
  'Registers',
  'Taxes',
  'Transactions'
]
const subItems = {
  Assets: {
    'Domain names': 'menu-item',
    'Intellectual property': {
      'Industrial designs': 'menu-item',
      Patents: 'menu-item',
      'Plant variety rights': 'menu-item',
      Trademarks: 'menu-item'
    },
    'Real estate': {
      'Assessed values': 'menu-item',
      Connections: 'menu-item',
      Permits: 'menu-item',
      'Real estate': 'menu-item',
      Sales: 'menu-item'
    },
    Transport: {
      Aircraft: {
        Aircraft: 'menu-item',
        Connections: 'menu-item'
      },
      'Motor vehicles': {
        'Commercial use': 'menu-item',
        Connections: 'menu-item',
        'Motor vehicles': 'menu-item',
        'Odometer reading': 'menu-item',
        Recalls: 'menu-item',
        Relocations: 'menu-item',
        'Road accidents': 'menu-item',
        Sales: 'menu-item',
        Thefts: 'menu-item',
        'Unclaimed motor vehicles': 'menu-item',
        'Vehicle inspections': 'menu-item'
      },
      Vessels: {
        Vessels: 'menu-item',
        Connections: 'menu-item'
      }
    }
  }
}

const menu = mainItems.map((a) => {
  const [icon, code, filtersApiKey] = config.main[a]
  return { name: a, icon, code, filtersApiKey }
})
const levels = Object.fromEntries(
  mainItems.map((name) => (subItems[name] ? [name, subItems[name]] : [name, 'menu-item']))
)

export default { menu, levels }
