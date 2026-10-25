import $util from '@/helpers/logic/util/util'

export default {
  Name: 'name',
  Type: ({ item }) => $util.convString($util.cutOffExcess(item.type)),
  Current: '',
  'Start date': '',
  'End date': ''
}
