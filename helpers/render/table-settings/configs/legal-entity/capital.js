export default {
  Capital: {
    Authorized: 'legal_entities.shares.kind=authorized&legal_entities.shares.capital',
    'Paid-up': 'legal_entities.shares.kind=paid_up&legal_entities.shares.capital',
    Share: 'legal_entities.shares.kind=share&legal_entities.shares.capital'
  },
  Shares: {
    Kinds: {
      Authorized: 'legal_entities.shares.kind=authorized',
      Share: 'legal_entities.shares.kind=share'
    },
    Types: {
      Ordinary: 'legal_entities.shares.type=ordinary',
      Preference: 'legal_entities.shares.type=preference'
    }
  }
}
