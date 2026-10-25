const buttonConfig = {
  'add-to-watchlistnew': [
    'Add to list',
    'M200-120v-640q0-33 23.5-56.5T280-840h240v80H280v518l200-86 200 86v-278h80v400L480-240 200-120Zm80-640h240-240Zm400 160v-80h-80v-80h80v-80h80v80h80v80h-80v80h-80Z'
  ],
  'add-to-watchlist': ['Add to list', 'bookmark_add'],
  'track-changesnew': [
    'Track updates',
    'M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880h40v331q18 11 29 28.5t11 40.5q0 33-23.5 56.5T480-400q-33 0-56.5-23.5T400-480q0-23 11-41t29-28v-86q-52 14-86 56.5T320-480q0 66 47 113t113 47q66 0 113-47t47-113q0-36-14.5-66.5T586-600l57-57q35 33 56 78.5t21 98.5q0 100-70 170t-170 70q-100 0-170-70t-70-170q0-90 57-156.5T440-717v-81q-119 15-199.5 105T160-480q0 134 93 227t227 93q134 0 227-93t93-227q0-69-27-129t-74-104l57-57q57 55 90.5 129.5T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z'
  ],
  'track-changes': ['Track changes', 'track_changes'],
  'add-to-comparison': ['Add to comparison', 'compare_arrows'],
  export: ['Export', 'download'],
  'edit-watchlist': [
    'Edit list',
    'M216-216h51l375-375-51-51-375 375v51Zm-72 72v-153l498-498q11-11 23.84-16 12.83-5 27-5 14.16 0 27.16 5t24 16l51 51q11 11 16 24t5 26.54q0 14.45-5.02 27.54T795-642L297-144H144Zm600-549-51-51 51 51Zm-127.95 76.95L591-642l51 51-25.95-25.05Z'
  ],
  'edit-existing-tracking': ['Edit tracking', 'edit'],
  'edit-new-tracking': ['Edit tracking', 'edit'],
  delete: [
    'Delete',
    'M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z'
  ],
  'delete-condition': ['Delete condition', 'remove'],
  'upgrade-subscription': ['Upgrade', 'expand_less'], // TODO: no icons
  'downgrade-subscription': ['Downgrade', 'expand_more'], // TODO: no icons
  'cancel-subscription': ['Cancel', 'close'] // TODO: no icons
}

const renderConfig = {
  search: ['track-changesnew', 'add-to-watchlistnew'],
  search_connections: ['add-to-watchlistnew'],
  watchlist_object: ['delete'],
  existing_tracking: ['edit-existing-tracking', 'add-to-comparison', 'delete'],
  new_tracking: ['edit-new-tracking', 'delete'],
  new_tracking_add_edit: ['delete-condition'],
  subscription: ['upgrade-subscription', 'downgrade-subscription', 'cancel-subscription']
}

export default (renderType) => {
  return (
    renderConfig[renderType]?.map((key) => {
      const [tooltip, icon] = buttonConfig[key]
      return { tooltip, icon, key }
    }) || null
  )
}
