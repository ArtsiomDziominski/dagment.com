import searchMetaConfigs from './get-search-meta/search-meta-configs'
import siteConfig from '@/site-config'
export default ({ routeName, $i18n, $route, $replaceMatch, $siteConfig }) => {
  const [title, description] = searchMetaConfigs[routeName].map((a) => $replaceMatch(a))
  const { locale } = $i18n
  const link = `${siteConfig.SITE_URL}${$route.path}`

  return {
    title,
    // link: [
    //   { rel: 'canonical', href: link },
    //   { rel: 'alternate', hreflang: locale, href: link }
    // ],
    meta: [
      { property: 'og:title', name: 'og:title', content: title },
      { property: 'description', name: 'description', content: description },
      { property: 'og:description', name: 'og:description', content: description },
      { property: 'og:url', name: 'og:url', content: link }
    ]
  }
}
