export default {
  BASE_URL: '__api_url__/users/api/v1',
  endpoints: {
    getExistingTrackings: '/__domain__/existing_objects_tracking/users/:user_id',
    postExistingTrackings: '/__domain__/existing_objects_tracking/users/:user_id',
    patchExistingTrackings: '/existing_objects_tracking',
    deleteExistingTrackings: '/existing_objects_tracking',
    getOneExistingTracking: '/__domain__/existing_objects_tracking/:id',
    patchExistingTrackingObject: '/__domain__/existing_objects_tracking/:id',
    getNewTrackings: '/__domain__/new_objects_tracking/users/:user_id',
    postNewTracking: '/__domain__/new_objects_tracking/users/:user_id',
    patchNewTrackings: '/__domain__/new_objects_tracking/:id',
    deleteNewTrackings: '/new_objects_tracking',
    patchNewTrackingsStatus: '/new_objects_tracking',
    getOneNewTrack: '/__domain__/new_objects_tracking/:id',
    getExistingTrackingsFilters: '/__domain__/existing_objects_tracking/users/:user_id/filters',
    getNewTrackingsFilters: '/__domain__/new_objects_tracking/users/:user_id/filters'
  }
}
