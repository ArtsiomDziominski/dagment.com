import addresses from '~/config/filters/advanced/sh_tr/addresses.js'
import amount from '~/config/filters/advanced/sh_tr/amount.js'
import authoritiesShort from '~/config/filters/advanced/sh_tr/authorities_short.js'
import campaign from '~/config/filters/advanced/sh_tr/campaign.js'
import data from '~/config/filters/advanced/sh_tr/data.js'
import dataSource from '~/config/filters/advanced/sh_tr/data_source.js'
import dates from '~/config/filters/advanced/sh_tr/dates.js'
import documents from '~/config/filters/advanced/sh_tr/documents.js'
import features from '~/config/filters/advanced/sh_tr/features.js'
import fundingSources from '~/config/filters/advanced/sh_tr/funding_sources.js'
import grantCategories from '~/config/filters/advanced/sh_tr/grant_categories.js'
import identifiers from '~/config/filters/advanced/sh_tr/identifiers.js'
import laws from '~/config/filters/advanced/sh_tr/laws.js'
import numberOfRecords from '~/config/filters/advanced/sh_tr/number_of_records.js'
import participants from '~/config/filters/advanced/sh_tr/participants.js'
import placesOfBusiness from '~/config/filters/advanced/sh_tr/places_of_business.js'
import productsAndServices from '~/config/filters/advanced/sh_tr/products_and_services.js'
import purposes from '~/config/filters/advanced/sh_tr/purposes.js'
import specifications from '~/config/filters/advanced/sh_tr/specifications.js'
import statuses from '~/config/filters/advanced/sh_tr/statuses.js'
import types from '~/config/filters/advanced/sh_tr/types.js'

export default {
  "id": "le_tr_",
  "title": "Transactions",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Transactions for filtering",
    "default": ""
  },
  "badge": {},
  "access": {
    "disabledForUserStatus": [
      "notReg"
    ],
    "description": "Available only for registered users",
    "isShow": true,
    "entities": [
      "le_legal_entities"
    ]
  },
  "children": [
    addresses,
    amount,
    authoritiesShort,
    campaign,
    data,
    dataSource,
    dates,
    documents,
    features,
    fundingSources,
    grantCategories,
    identifiers,
    laws,
    numberOfRecords,
    participants,
    placesOfBusiness,
    productsAndServices,
    purposes,
    specifications,
    statuses,
    types
  ]
}
