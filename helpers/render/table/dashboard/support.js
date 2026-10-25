import util from '@/helpers/logic/util/util'

export default {
  '#': {
    type: 'link',
    function: ({ item }) => item.number,
    attrs: {
      short: true
    },
    href: ({ item }) => `/dashboard/support/topics/${item.number}/`
  },
  Created: ({ item }) => item.created_at.split(' ')[0],
  Topic: {
    type: 'link',
    path: 'name',
    href: ({ item }) => `/dashboard/support/topics/${item.number}/`
  },
  Status: ({ item }) => util.convString(item.status)
}
