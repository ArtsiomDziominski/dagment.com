export default [
  {
    name: 'Legal entities',
    type: 'legal_entity',
    rows: [
      {
        name: 'Records to view',
        type: 'limit_record_view',
        fields: []
      },
      {
        name: 'Records to export',
        type: 'limit_record_download',
        fields: []
      },
      {
        name: 'Full profile data',
        fields: [true, true, true, true, true]
      },
      {
        name: 'Watchlists',
        fields: [true, true, true, true, true]
      },
      {
        name: 'Existing legal entity tracking',
        type: 'tracking_existing',
        fields: []
      },
      {
        name: 'New legal entity tracking',
        type: 'tracking_new',
        fields: []
      },
      {
        name: 'Bulk data export',
        fields: [true, true, true, true, true]
      },
      {
        name: 'API',
        type: 'access_api',
        fields: []
      },
      {
        name: 'Additional data request',
        fields: ['', '', '', true, true]
      }
    ]
  },
  {
    name: 'Members',
    type: 'member',
    rows: [
      {
        name: 'Records to view',
        type: 'limit_record_view',
        fields: []
      },
      {
        name: 'Records to export',
        type: 'limit_record_download',
        fields: []
      },
      {
        name: 'Full profile data',
        fields: [true, true, true, true, true]
      },
      {
        name: 'Watchlists',
        fields: [true, true, true, true, true]
      },
      {
        name: 'Existing member tracking',
        type: 'tracking_existing',
        fields: []
      },
      {
        name: 'New member tracking',
        type: 'tracking_new',
        fields: []
      },
      {
        name: 'Bulk data export',
        fields: [true, true, true, true, true]
      },
      {
        name: 'API',
        type: 'access_api',
        fields: []
      }
    ]
  }
]
