import otherLevelsConfigs from './other-levels-configs'
import legalEntity from './legal-entity/index'
import member from './member/index'
import real_estate from './real-estate/index'

export default {
  ...otherLevelsConfigs,
  legal_entity: legalEntity,
  member,
  real_estate
}
