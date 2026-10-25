import data from '~/config/filters/advanced/components/data'
import dates from '~/config/filters/advanced/components/dates'
import measures from '~/config/filters/advanced/components/measures'
import specifications from '~/config/filters/advanced/components/specifications'
import types from '~/config/filters/advanced/components/types'

export default {
  id: 'specifications',
  title: 'Specifications',
  prefixId: 're_re_',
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
    data({ id: '' }),
    dates({ id: '' }),
    measures({ id: '' }),
    specifications({ id: '' }),
    types({ id: '' })
  ]
}
