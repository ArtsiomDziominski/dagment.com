import levelConfigs from './levels-configs/levels-configs'
import getSection from './get-section'

export default (entityType, { configKey, code }) => {
  const config = levelConfigs[entityType][configKey]
  const result = {}

  for (const key in config) {
    const value = config[key]
    if (Array.isArray(value) && value[0] === 'section') {
      const [, options] = value
      const section = getSection(key, code, options)
      for (const key in section) {
        result[key] = section[key]
      }
    } else result[key] = value
  }

  return result
}
