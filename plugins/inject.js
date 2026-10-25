import api from '@/helpers/api/api'

import siteConfig from '@/site-config'
import entities from '@/entities'
import util from '@/helpers/logic/util/util'
import setPopup from '@/helpers/logic/set-popup'
import paddleCheckout from '@/helpers/logic/paddle-checkout'
import getMeta from '@/helpers/logic/get-meta/get-meta'
import renderLocation from '@/helpers/logic/util/render-location/render-location'
import setTemporal from '@/helpers/logic/util/set-temporal'
import replaceMatch from '@/helpers/logic/replace-match'

export default function (ctx, inject) {
  const entity = () => {
    const path = ctx.route.path
    let type = 'legal_entity'

    if (path.includes('accounting') && !path.includes('industry-accounting')) type = 'accounting'
    else if (path.includes('/facilities/')) type = 'facility'
    else if (path.includes('/transactions/')) type = 'transaction'
    else if (path.includes('/permits/')) type = 'permit'
    else if (path.includes('/violations/')) type = 'violation'
    else if (path.includes('/inspections/')) type = 'inspection'
    else if (path.includes('/mergers-and-acquisitions/')) type = 'mergers_and_acquisitions'
    else if (path.includes('compan') || path.includes('contacts/search')) type = 'legal_entity'
    else if (path.includes('connections')) type = 'member'
    else if (path.includes('real-estate')) type = 'real_estate'
    else if (path.includes('share')) type = 'share'

    return entities[type]
  }

  const ls = {
    get: (key) => JSON.parse(localStorage.getItem(key)),
    set: (key, val) => localStorage.setItem(key, JSON.stringify(val)),
    clear: () => localStorage.clear()
  }

  const setNotice = (type, payload) => {
    const { store } = ctx
    const result = type === null ? null : { type, payload }
    store.commit('setNotice', result)
  }

  const toggleTrackStatus = (items = [], entityType, status) => {
    const { $api, route, store } = ctx
    const routePath = route.path

    if (routePath.includes('existing')) {
      $api('patchExistingTrackings', {
        data: {
          existing_objects_tracking_id: items.map((e) => e.id),
          status
        }
      }).then(() => {
        store.dispatch('tracking/getExistingTrackings', {
          params: {
            status: 'active,inactive',
            type: entityType
          }
        })
      })
    } else if (routePath.includes('new')) {
      $api('patchNewTrackingsStatus', {
        data: {
          new_objects_tracking_id: items.map((e) => e.id),
          status
        }
      }).then(() => {
        store.dispatch('tracking/getNewTracks', {
          params: {
            status: 'active,inactive',
            type: entityType
          }
        })
      })
    }
  }

  inject('siteConfig', siteConfig)
  inject('api', api(ctx))
  inject('entity', entity)
  inject('entities', entities)
  inject('ls', ls)
  inject('util', util)
  inject('renderLocation', renderLocation(ctx))
  inject('setTemporal', setTemporal(ctx))
  inject('setPopup', setPopup(ctx))
  inject('setNotice', setNotice)
  inject('replaceMatch', replaceMatch(ctx))
  inject('paddleCheckout', paddleCheckout(ctx))
  inject('getMeta', getMeta(ctx))
  inject('toggleTrackStatus', toggleTrackStatus)
}
