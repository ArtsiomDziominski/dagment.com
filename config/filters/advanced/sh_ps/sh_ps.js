import productsAndServices from '~/config/filters/advanced/sh_ps/products_and_services.js'

export default {
  "id": "le_ps_",
  "title": "Products and services",
  "icon": "",
  "expandedByDefault": true,
  "tooltip": {
    "legal_entity": "Products and services for filtering",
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
    ...productsAndServices
  ]
}
