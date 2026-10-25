import types from '~/config/filters/advanced/components/types'
import dates from '~/config/filters/advanced/components/dates'
import data from '~/config/filters/advanced/components/data'
import features from '~/config/filters/advanced/components/features'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import basement_types from '~/config/filters/advanced/components/basement_types'
import building_condition_types from '~/config/filters/advanced/components/building_condition_types'
import application_area from '~/config/filters/advanced/components/application_area'
import building_materials from '~/config/filters/advanced/components/building_materials'
import building_quality_types from '~/config/filters/advanced/components/building_quality_types'
import building_types from '~/config/filters/advanced/components/building_types'
import group_climate from '~/config/filters/advanced/components/group/group_climate'
import garage_types from '~/config/filters/advanced/components/garage_types'
import roof_types from '~/config/filters/advanced/components/roof_types'

export default {
  id: `objects`,
  title: 'Objects',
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
    basement_types({ id: '' }),
    building_condition_types({ id: '' }),
    {
      id: 'building_materials',
      title: 'Building materials',
      icon: '',
      tooltip: 'Filter facilities by building materials',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [application_area({ id: 'building_materials' }), building_materials({ id: '' })]
    },
    building_quality_types(),
    building_types(),
    group_climate(),
    data({ id: 'object' }),
    dates({ id: 'object' }),
    // group_districts(),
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
        data({ id: 'object_indicator' }),
        features({ id: 'object' }),
        types({ id: `object_indicator` })
      ]
    },
    garage_types(),
    roof_types(),
    {
      id: 'rooms',
      title: 'Rooms',
      icon: '',
      tooltip: 'Filter facilities by rooms',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        data({ id: 'room' }),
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
            data({ id: `room_indicator` }),
            dates({ id: `room_indicator` }),
            features({ id: `room` }),
            types({ id: `room_indicator` })
          ]
        },
        {
          id: 'specifications',
          title: 'Specifications',
          icon: '',
          tooltip: 'Filter facilities by specifications',
          badge: {},
          access: {
            disabledForUserStatus: [],
            description: '',
            isShow: true
          },
          modifiers: [],
          children: [
            data({ id: 'room_specification' }),
            dates({ id: 'room_specification' }),
            measures({ id: 'room' }),
            specifications({ id: 'room' }),
            types({ id: 'room_specification' })
          ]
        },
        types({ id: `room` })
      ]
    },
    {
      id: 'specifications',
      title: 'Specifications',
      icon: '',
      tooltip: 'Filter facilities by specifications',
      badge: {},
      access: {
        disabledForUserStatus: [],
        description: '',
        isShow: true
      },
      modifiers: [],
      children: [
        data({ id: 'object_specification' }),
        measures({ id: 'object_specification' }),
        specifications({ id: 'object' }),
        types({ id: 'object_specification' })
      ]
    },
    types({ id: 'object' })
  ]
}
