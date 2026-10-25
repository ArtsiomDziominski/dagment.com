import empty from './empty'

import member from './search/member'
import share from './search/share'
import legalEntity from './search/legal-entity'
import nameHistory from './name-history'
import statusHistory from './status-history'
import addressHistory from './address-history'
import employeesHistory from './employees-history'
import industryHistory from './industry-history'

import legalEntityListTypeSize from './list-type/legal-entity-size'
import legalEntityListTypeFeature from './list-type/legal-entity-feature'
import legalEntityListTypeIndustry from './list-type/legal-entity-industry'
import legalEntityListTypeJurisdiction from './list-type/legal-entity-jurisdiction'
import legalEntityListTypeNewlyRegistered from './list-type/legal-entity-newly-registered'

import contact from './dashboard/contact'
import support from './dashboard/support'
import watchlist from './dashboard/watchlist'
import newTracking from './dashboard/new-tracking'
import existingTracking from './dashboard/existing-tracking'

import legalEntityNames from './details/legal-entity/names'
import legalEntityAddresses from './details/legal-entity/addresses'

import legalEntityBankAccounts from './details/legal-entity/bank-accounts'

import $util from '@/helpers/logic/util/util'
import renderUtil from '@/helpers/logic/util/render'

const renders = {
  empty,
  member,
  share,
  contact,
  support,
  watchlist,
  legal_entity: legalEntity,
  new_tracking: newTracking,
  existing_tracking: existingTracking,
  'name-history': nameHistory,
  'status-history': statusHistory,
  'address-history': addressHistory,
  'employees-history': employeesHistory,
  'industry-history': industryHistory,
  'legal-entity-list-type-size': legalEntityListTypeSize,
  'legal-entity-list-type-feature': legalEntityListTypeFeature,
  'legal-entity-list-type-industry': legalEntityListTypeIndustry,
  'legal-entity-list-type-jurisdiction': legalEntityListTypeJurisdiction,
  'legal-entity-list-type-newly-registered': legalEntityListTypeNewlyRegistered,
  'legal-entity-names': legalEntityNames,
  'legal-entity-addresses': legalEntityAddresses,
  'legal-entity-bank-accounts': legalEntityBankAccounts
}

export default (renderType, { item, headers, $store = {} }) => {
  const render = renders[renderType]

  return headers.map((header) =>
    getItemValueFromHeader(render[header] || render.default, { item, header, $store })
  )
}

const getItemValueFromHeader = (render, args) => {
  let result = { value: '' }
  if (!render) return result

  const { item } = args
  const type = render.type
  const renderPath = render.path || render
  const config = render.config || null

  if (typeof render === 'function') result.value = $util.getSafe(() => render(args))
  else if (render.function) result.value = $util.getSafe(() => render.function(args))
  else if (type !== 'computed') result.value = renderUtil.getValueFromStringPath(item, renderPath)

  if (render.href) result.href = $util.getSafe(() => render.href(args))

  const funcs = {
    findDate: () => {
      result.value = findByMatch(renderUtil.getValueFromStringPath(item, renderPath), config).split(
        ' '
      )[0]
    },
    findByMatch: () => {
      result.value = findByMatch(renderUtil.getValueFromStringPath(item, renderPath), config)
    },
    computed: () => {
      result = $util.getSafe(() => render.compute(args))
    }
  }

  const func = funcs[type]
  if (func) func()

  result.type = type

  if (render.attrs) result = { ...result, ...render.attrs }

  return result
}

const findByMatch = (arr = [], { match, valueKeys }) => {
  if (!arr.length) return ''

  const found = arr.find((item) => match.every((e) => item[e.key] === e.value))
  return found ? found[valueKeys.find((e) => found[e])] : ''
}
