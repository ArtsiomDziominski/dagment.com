import { nanoid } from 'nanoid'

export default ({ $cookie, $route, $siteConfig }) => {
  const setUID = () => {
    const cookieUid = $cookie.get('uid')
    if (cookieUid) {
      return cookieUid
    }
    const uid = nanoid()
    $cookie.set('uid', uid, {
      path: '/',
      domain: process.env.NODE_ENV === 'development' ? null : $siteConfig.DOMAIN,
      maxAge: 60 * 60 * 24 * 365
    })
    return uid
  }
  const setUTM = () => {
    if (!$route.fullPath.includes('utm')) {
      return
    }

    const query = $route.query
    const cookieUTM = $cookie.get('utm')
    const utm = {}

    for (const prop in query) {
      if (prop.includes('utm')) {
        utm[prop] = query[prop]
      }
    }

    if (cookieUTM) {
      $cookie.remove('utm')
    }

    $cookie.set('utm', utm, { maxAge: 60 * 60 * 24 * 14 })
  }

  return { setUID, setUTM }
}
