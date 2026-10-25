export default async ({ data: responseData, params, endpoint }, ctx) => {
  const handlers = {
    getWatchlistObjects: async (data) => {
      const entity = ctx.$entities[params.type]
      const { getItems } = entity
      const objects = data?.objects?.data || []
      const result = await ctx
        .$api(getItems, {
          params: {
            count: params.count || 50,
            le_le_id: objects.map((e) => e.object_id).join('|'),
            arrays: 'le_legal_entities|le_identifiers|le_industries|le_contacts'
          }
        })
        .then(({ data: entities }) =>
          objects
            .map((object) => {
              const found = entities.find(
                (f) => Number(entity.getID(f)) === Number(object.object_id)
              )

              if (!found) return null
              return { ...found, ...object }
            })
            .filter((e) => e)
        )
        .catch(() => [])

      return result
    },
    getExistingTrackings: async (data) => {
      const { getItems, getID } = ctx.$entities[params.type]
      const trackings = data
      const ids = ctx.$util.unique(trackings.map((e) => e.object_id)).join('|')
      // const idParam = {
      //   legal_entity: 'le_le_id',
      //   member: 'id'
      // }

      const result = await ctx
        .$api(getItems, {
          params: {
            le_le_id: ids,
            count: params.count || 50
          }
        })
        .then(({ data: entities }) => {
          const output = trackings.map((tracking) => {
            const found =
              entities.find((entity) => Number(getID(entity)) === Number(tracking.object_id)) || {}

            if (!found) return null
            return { ...tracking, ...found }
          })
          return output
        })
        .catch(() => [])

      return result
    },
    getBrowsingHistory: async (data) => {
      const { getItems } = ctx.$entities[params.subtypes]
      const history = data
      const entitiesIds = ctx.$util.unique(history.map((e) => e.object_id)).join('|')
      const entities = await ctx
        .$api(getItems, {
          params: {
            le_le_id: entitiesIds,
            count: params.count || 50
          }
        })
        .then(({ data }) => data)
        .catch(() => [])
      return { history, entities }
    }
  }

  const handler = handlers[endpoint]
  const data = handler ? await handler(responseData) : responseData
  return data
}
