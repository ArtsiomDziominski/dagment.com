import configs from './other-configs'

const menus = {
  accounting: {
    main: ['Accounting'],
    sub: {}
  },
  facility: {
    main: ['Facilities'],
    sub: {}
  },
  permit: {
    main: ['Permits'],
    sub: {}
  },
  transaction: {
    main: ['Transactions'],
    sub: {}
  },
  violation: {
    main: ['Inspections and violations'],
    sub: {}
  },
  inspection: {
    main: ['Inspections and violations'],
    sub: {}
  },
  mergers_and_acquisitions: {
    main: ['Mergers and acquisitions'],
    sub: {}
  }
}

const output = {}

for (const entityType in menus) {
  const { main, sub } = menus[entityType]
  const menu = main.map((a) => {
    const [icon, code, filtersApiKey] = configs[entityType].main[a]
    return { name: a, icon, code, filtersApiKey }
  })
  const levels = Object.fromEntries(
    main.map((name) => (sub[name] ? [name, sub[name]] : [name, 'menu-item']))
  )
  output[entityType] = { menu, levels }
}

export default output
