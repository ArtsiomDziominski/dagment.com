import features from '~/config/filters/advanced/components/features'
import basis from '~/config/filters/advanced/components/basis'

export default function group_basis(params = { id: '' }) {
  const { id } = params
  const idAddresses = id ? `${id}_` : ''

  return {
    id: `${idAddresses}basis`,
    title: 'Basis',
    icon: '',
    tooltip: 'Filter basic',
    badge: {},
    access: {
      disabledForUserStatus: [],
      description: '',
      isShow: true
    },
    modifiers: [],
    children: [
      basis(),
      features({ id: 'basis' })
    ]
  }
}

