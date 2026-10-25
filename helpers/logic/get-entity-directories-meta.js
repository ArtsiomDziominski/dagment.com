import siteConfig from '@/site-config'
// TODO: Must be only 1 meta generating function
export default ({ title, description, $i18n, $route }) => {
  const { locale } = $i18n
  const link = `${siteConfig.SITE_URL}${$route.path}`

  return {
    title,
    link: [
      { rel: 'canonical', href: link },
      { rel: 'alternate', hreflang: locale, href: link }
    ],
    meta: [
      { property: 'og:title', name: 'og:title', content: title },
      { property: 'description', name: 'description', content: description },
      { property: 'og:description', name: 'og:description', content: description },
      { property: 'og:url', name: 'og:url', content: link }
    ]
  }
}
