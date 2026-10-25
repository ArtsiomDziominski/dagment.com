import $entities from '@/entities'
import $util from '@/helpers/logic/util/util'

export default {
  '#': {
    path: 'number',
    attrs: {
      short: true
    }
  },
  Name: {
    type: 'link',
    path: 'name',
    href: ({ item }) =>
      `/dashboard/tracking/new/${$entities[item.type].searchHref}/edit/${item.number}/`,
    attrs: {
      style: 'min-width: 250px'
    }
  },
  Status: ({ item }) => $util.convString(item.status),
  Created: ({ item }) => item.created_at.split(' ')[0]
}
