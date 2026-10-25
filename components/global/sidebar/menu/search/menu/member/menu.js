import config from './config'

const mainItems = ['Connections']
const subItems = {}

const menu = mainItems.map((a) => {
  const [icon, code, filtersApiKey] = config.main[a]
  return { name: a, icon, code, filtersApiKey }
})
const levels = Object.fromEntries(
  mainItems.map((name) => (subItems[name] ? [name, subItems[name]] : [name, 'menu-item']))
)

export default { menu, levels }
