export default {
  data: {
    id: 238,
    created_at: '2024-11-30',
    parent_dataset: {
      id: 170,
      name: 'Active Corporations since 1800',
      status: false
    },
    name: 'Registered Agents',
    description: 'List of agents associated with active corporations',
    update_frequency: 30,
    source_update_frequency: 7,
    source_trust_level: 'highest',
    location: {
      id: 8402,
      uri: 'new-york',
      name: 'New York',
      status: false,
      parent_location: {
        id: 234,
        uri: 'united-states',
        name: 'United States'
      }
    },
    update_queue: {
      next_updated_at: '2024-12-07',
      last_updated_at: '2024-10-27',
      result: 'success'
    }
  }
}
