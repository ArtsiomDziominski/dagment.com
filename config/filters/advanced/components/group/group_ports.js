import components from '~/config/filters/advanced/components/components'
import dates from '~/config/filters/advanced/components/dates'
import locations from '~/config/filters/advanced/components/locations'
import types from '~/config/filters/advanced/components/types'
import data from '~/config/filters/advanced/components/data'
import features from '~/config/filters/advanced/components/features'
import ports from '~/config/filters/advanced/components/ports'

export default function group_ports(params = { id: '' }) {
  const { id } = params
  const idPorts = id ? `${id}_` : ''

  return {
    id: `${idPorts}group_ports`,
    title: 'Ports',
    icon: '',
    tooltip: 'Filter ports',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      {
        id: 'addresses',
        title: 'Addresses',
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
          components({ id: `${idPorts}port_address` }),
          locations({ id: `${idPorts}port_address` }),
          types({ id: `${idPorts}port_address`})
        ]
      },
      {
        id: 'features',
        title: 'Features',
        icon: '',
        tooltip: 'Filter facilities by features',
        badge: {},
        access: {
          disabledForUserStatus: [],
          description: '',
          isShow: true
        },
        modifiers: [],
        children: [
          features({ id: `${idPorts}port` }),
          types({ id: `${idPorts}port_indicator` })
        ]
      },
      ports()
    ]
  }
}

