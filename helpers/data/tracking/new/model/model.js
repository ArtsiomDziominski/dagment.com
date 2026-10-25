import legalEntity from './legal-entity'
import member from './member'

const models = {
  member,
  legal_entity: legalEntity
}

export default (entityType) => models[entityType]
