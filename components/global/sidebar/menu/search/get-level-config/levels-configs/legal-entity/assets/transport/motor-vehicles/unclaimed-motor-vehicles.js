export default {
  Actions: {
    param: `am_un_actions[availability=][accuracy=]`,
    fields: ['startsWith', 'valueInput']
  },
  addresses: ['section'],
  amount: ['section'],
  data: ['section', { type: 'unclaimed_road_transport' }],
  dataSource: ['section'],
  dates: ['section'],
  documents: ['section'],
  features: ['section'],
  identifiers: ['section'],
  numberOfRecords: ['section'],
  participants: ['section'],
  specifications: ['section'],
  statuses: ['section']
}
