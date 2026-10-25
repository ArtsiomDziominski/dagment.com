import legalEntity from './legal-entity'
import member from './member'

const configs = {
  member,
  legal_entity: legalEntity
}

export default (entityType) => configs[entityType]
