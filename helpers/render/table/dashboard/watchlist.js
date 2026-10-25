import $entities from '@/entities'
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
    href: ({ item }) => {
      const entity = $entities[item.type]
      return `/${entity.searchHref}/lists/${item.number}/`
    }
  },
  Description: 'description',
  Records: 'total_objects',
  Created: ({ item }) => item.created_at.split(' ')[0]
}
