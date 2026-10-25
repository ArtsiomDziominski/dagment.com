import data from '~/config/filters/advanced/components/data'
import classes from '~/config/filters/advanced/components/classes'
import features from '~/config/filters/advanced/components/features'

export default function group_classes(params = { id: '' }) {
  const { id } = params
  const idClasses = id ? `${id}_` : ''

  return {
    id: `classes`,
    title: 'Classes',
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
      classes({ id: idClasses }),
      data({ id: `${idClasses}class` }),
      features({ id: `${idClasses}class` })
    ]
  }
}

