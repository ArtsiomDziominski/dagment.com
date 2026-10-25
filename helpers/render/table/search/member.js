import memberUtil from '@/helpers/logic/util/member'

export default {
  Name: {
    type: 'link',
    function: ({ item }) => memberUtil.getName(item),
    href: ({ item }) => memberUtil.getProfileHref(item),
    attrs: {
      target: '_blank'
    }
  },
  Positions: '',
  Companies: 'legal_entities.length',
  Citizenship: '',
  'Date of birth': ''
}
