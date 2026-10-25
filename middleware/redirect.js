export default function ({ redirect, route, i18n }) {
  const { path, query, params, hash } = route
  const lastSymbol = path.slice(-1)
  let redirectReason
  let newPath = path

  if (!path.includes(i18n.locale)) {
    redirectReason = 'NO LOCALE'
    newPath = `/${i18n.locale}${path}`
  }

  if (lastSymbol !== '/') {
    redirectReason = 'NO END SLASH'
    newPath = `${newPath}/`
  } else if (path.includes('//')) {
    redirectReason = 'DOUBLE SLASH AT THE END'
    newPath = newPath
      .split('/')
      .filter((a) => a)
      .join('/')
    newPath = `/${newPath}/`
  }

  if (redirectReason) redirect(301, { path: newPath, query, params, hash })
}
