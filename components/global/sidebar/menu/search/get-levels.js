export default (config) => {
  const result = {}

  for (const key in config) {
    const levels = key.split('.')
    const lastIndex = levels.length - 1
    let current = result

    for (const [index, level] of levels.entries()) {
      if (!current[level]) {
        if (index === lastIndex) current[level] = 'fields'
        else current[level] = {}
      }
      current = current[level]
    }
  }

  return result
}
