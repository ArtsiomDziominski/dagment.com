const renderConfig = {
  watchlist: [
    [
      {
        label: `View list`,
        action: 'view-list'
      },
      {
        label: 'Edit list',
        action: 'edit-watchlist'
      }
    ],
    [
      {
        label: 'Delete list',
        action: 'delete'
      }
    ]
  ],
  watchlist_object: [
    [
      {
        label: 'View profile',
        action: 'view-profile'
      },
      {
        label: `Track updates`,
        action: 'track-changes'
      }
    ]
  ],
  search: [
    [
      {
        label: `Track updates`,
        action: 'track-changes'
      },
      {
        label: 'Add to list',
        action: 'add-to-watchlist'
      },
      {
        label: 'View profile',
        action: 'view-profile'
      }
    ]
  ],
  search_connections: [
    [
      {
        label: 'View profile',
        action: 'view-profile'
      },
      {
        label: 'Add to list',
        action: 'add-to-watchlist'
      }
    ]
  ]
}

export default (renderType) => {
  return renderConfig[renderType] || null
}
