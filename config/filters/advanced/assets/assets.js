import intellectual_property from '~/config/filters/advanced/assets/intellectual_property/intellectual_property'
import patents from '~/config/filters/advanced/assets/intellectual_property/patents'
import plant_variety_rights from '~/config/filters/advanced/assets/intellectual_property/plant_varieties'
import trademarks from '~/config/filters/advanced/assets/intellectual_property/trademarks'
import assessed_values from '~/config/filters/advanced/assets/real_estate/valuations'
import documents from '~/config/filters/advanced/assets/real_estate/documents'
import members from '~/config/filters/advanced/assets/real_estate/members'
import permits from '~/config/filters/advanced/assets/real_estate/permits'
import real_estate from '~/config/filters/advanced/assets/real_estate/real_estate'
import transactions from '~/config/filters/advanced/assets/real_estate/transactions'
import taxes from '~/config/filters/advanced/assets/real_estate/taxes'
import aircraft from '~/config/filters/advanced/assets/transport/aircraft'
import vessels from '~/config/filters/advanced/assets/transport/vessels'
import motor_vehicles from '~/config/filters/advanced/assets/transport/motor_vehicles'
import specifications from '~/config/filters/advanced/assets/real_estate/specifications'
import group_documents from '~/config/filters/advanced/components/group/group_documents'

export default {
  id: 'ip_id_',
  title: 'Assets',
  icon: '',
  expandedByDefault: true,
  tooltip: {
    legal_entity: 'Assets for filtering',
    default: ''
  },
  badge: {},
  access: {
    disabledForUserStatus: ['notReg'],
    description: 'Available only for registered users',
    isShow: true,
    entities: ['le_legal_entities']
  },
  children: [
    {
      id: `intellectual_property`,
      title: 'Intellectual property',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [intellectual_property, patents, plant_variety_rights, trademarks]
    },
    {
      id: `real_estate`,
      title: 'Real estate',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        assessed_values,
        group_documents(),
        members,
        permits,
        real_estate,
        transactions,
        taxes,
        specifications
      ]
    },
    {
      id: `transport`,
      title: 'Transport',
      icon: '',
      tooltip: '',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [aircraft, motor_vehicles, vessels]
    }
  ]
}
