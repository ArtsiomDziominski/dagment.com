const navigationData = [
  [
    'Solutions',
    [
      ['Competitive intelligence', ''],
      ['Sales intelligence', ''],
      ['Data enrichment', '']
    ]
    // [
    //   ['Competitive intelligence', '#'],
    //   ['Sales intelligence', '#'],
    //   ['Data enrichment', '#']
    // ]
  ],
  [
    'Tools',
    [
      ['Tracking company changes', ''],
      ['Tracking new companies', ''],
      ['Bulk data export', ''],
      ['API', '']
    ]
  ],
  ['Pricing', '/en-us/info/pricing/', 'nofollow'],
  [
    'Resources',
    [
      ['Our data', ''],
      ['Knowledge Base', ''],
      ['Contacts', '', 'nofollow']
    ]
  ]
]

const transformNavigationToTree = (navigationData) => navigationData.map(transformNavigationItem)

const transformNavigationItem = (item) => {
  const hasSubmenu = Array.isArray(item[1])
  if (hasSubmenu) return transformParentMenuItem(item)
  return transformLeafMenuItem(item)
}

const transformParentMenuItem = ([label, children]) => ({
  label,
  children: children.map(transformNavigationItem)
})

const transformLeafMenuItem = ([label, href, rel]) => ({ label, href, rel: rel ?? '' })

const navigationTree = transformNavigationToTree(navigationData)

export default navigationTree
