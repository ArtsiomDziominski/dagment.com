import legalEntity from './legal-entity'
import member from './member'

const settings = {
  member,
  legal_entity: legalEntity
}

export default (entityType) => settings[entityType]
