export default [
  {
    id: 54,
    uri: 'activities-of-real-estate-agencies',
    name: 'Activities of real estate agencies',
    parent_industries: [
      {
        id: 52,
        uri: 'real-estate-activities-on-a-fee-or-contract-basis',
        name: 'Real estate activities on a fee or contract basis'
      }
    ],
    child_industries: []
  },
  {
    id: 55,
    uri: 'activities-of-real-estate-brokers',
    name: 'Activities of real estate brokers',
    parent_industries: [
      {
        id: 52,
        uri: 'real-estate-activities-on-a-fee-or-contract-basis',
        name: 'Real estate activities on a fee or contract basis'
      }
    ],
    child_industries: []
  },
  {
    id: 2,
    uri: 'agriculture',
    name: 'Agriculture',
    parent_industries: [],
    child_industries: [
      {
        id: 6,
        uri: 'crop-production',
        name: 'Crop production'
      },
      {
        id: 7,
        uri: 'animal-production',
        name: 'Animal production'
      }
    ]
  },
  {
    id: 17,
    uri: 'air-freight-transportation',
    name: 'Air freight transportation',
    parent_industries: [
      {
        id: 15,
        uri: 'freight-transportation',
        name: 'Freight transportation'
      }
    ],
    child_industries: [
      {
        id: 34,
        uri: 'scheduled-air-freight-transportation',
        name: 'Scheduled air freight transportation'
      },
      {
        id: 35,
        uri: 'nonscheduled-air-freight-transportation',
        name: 'Nonscheduled air freight transportation'
      }
    ]
  },
  {
    id: 23,
    uri: 'air-passenger-transportation',
    name: 'Air passenger transportation',
    parent_industries: [
      {
        id: 21,
        uri: 'passenger-transportation',
        name: 'Passenger transportation'
      }
    ],
    child_industries: [
      {
        id: 38,
        uri: 'scheduled-air-passenger-transportation',
        name: 'Scheduled air passenger transportation'
      },
      {
        id: 39,
        uri: 'nonscheduled-air-passenger-transportation',
        name: 'Nonscheduled air passenger transportation'
      }
    ]
  },
  {
    id: 7,
    uri: 'animal-production',
    name: 'Animal production',
    parent_industries: [
      {
        id: 2,
        uri: 'agriculture',
        name: 'Agriculture'
      }
    ],
    child_industries: []
  },
  {
    id: 6,
    uri: 'crop-production',
    name: 'Crop production',
    parent_industries: [
      {
        id: 2,
        uri: 'agriculture',
        name: 'Agriculture'
      }
    ],
    child_industries: [
      {
        id: 8,
        uri: 'growing-of-non-perennial-crops',
        name: 'Growing of non-perennial crops'
      }
    ]
  },
  {
    id: 56,
    uri: 'education',
    name: 'Education',
    parent_industries: [],
    child_industries: []
  },
  {
    id: 4,
    uri: 'fishing',
    name: 'Fishing',
    parent_industries: [],
    child_industries: []
  },
  {
    id: 3,
    uri: 'forestry',
    name: 'Forestry',
    parent_industries: [],
    child_industries: []
  },
  {
    id: 15,
    uri: 'freight-transportation',
    name: 'Freight transportation',
    parent_industries: [
      {
        id: 14,
        uri: 'transportation',
        name: 'Transportation'
      }
    ],
    child_industries: [
      {
        id: 17,
        uri: 'air-freight-transportation',
        name: 'Air freight transportation'
      },
      {
        id: 19,
        uri: 'ground-freight-transportation',
        name: 'Ground freight transportation'
      },
      {
        id: 20,
        uri: 'water-freight-transportation',
        name: 'Water freight transportation'
      },
      {
        id: 27,
        uri: 'space-freight-transportation',
        name: 'Space freight transportation'
      }
    ]
  },
  {
    id: 19,
    uri: 'ground-freight-transportation',
    name: 'Ground freight transportation',
    parent_industries: [
      {
        id: 15,
        uri: 'freight-transportation',
        name: 'Freight transportation'
      }
    ],
    child_industries: [
      {
        id: 16,
        uri: 'road-freight-transportation',
        name: 'Road freight transportation'
      },
      {
        id: 18,
        uri: 'rail-freight-transportation',
        name: 'Rail freight transportation'
      },
      {
        id: 29,
        uri: 'pipeline-freight-transportation',
        name: 'Pipeline freight transportation'
      }
    ]
  },
  {
    id: 22,
    uri: 'ground-passenger-transportation',
    name: 'Ground passenger transportation',
    parent_industries: [
      {
        id: 21,
        uri: 'passenger-transportation',
        name: 'Passenger transportation'
      }
    ],
    child_industries: [
      {
        id: 25,
        uri: 'road-passenger-transportation',
        name: 'Road passenger transportation'
      },
      {
        id: 26,
        uri: 'rail-passenger-transportation',
        name: 'Rail passenger transportation'
      }
    ]
  },
  {
    id: 9,
    uri: 'growing-of-cereals-crops',
    name: 'Growing of cereals crops',
    parent_industries: [
      {
        id: 8,
        uri: 'growing-of-non-perennial-crops',
        name: 'Growing of non-perennial crops'
      }
    ],
    child_industries: [
      {
        id: 13,
        uri: 'growing-of-rice',
        name: 'Growing of rice'
      }
    ]
  },
  {
    id: 10,
    uri: 'growing-of-leguminous-crops',
    name: 'Growing of leguminous crops',
    parent_industries: [
      {
        id: 8,
        uri: 'growing-of-non-perennial-crops',
        name: 'Growing of non-perennial crops'
      }
    ],
    child_industries: []
  },
  {
    id: 8,
    uri: 'growing-of-non-perennial-crops',
    name: 'Growing of non-perennial crops',
    parent_industries: [
      {
        id: 6,
        uri: 'crop-production',
        name: 'Crop production'
      }
    ],
    child_industries: [
      {
        id: 9,
        uri: 'growing-of-cereals-crops',
        name: 'Growing of cereals crops'
      },
      {
        id: 10,
        uri: 'growing-of-leguminous-crops',
        name: 'Growing of leguminous crops'
      },
      {
        id: 11,
        uri: 'growing-of-oil-seeds',
        name: 'Growing of oil seeds'
      },
      {
        id: 12,
        uri: 'growing-of-vegetables',
        name: 'Growing of vegetables'
      }
    ]
  },
  {
    id: 11,
    uri: 'growing-of-oil-seeds',
    name: 'Growing of oil seeds',
    parent_industries: [
      {
        id: 8,
        uri: 'growing-of-non-perennial-crops',
        name: 'Growing of non-perennial crops'
      }
    ],
    child_industries: []
  },
  {
    id: 13,
    uri: 'growing-of-rice',
    name: 'Growing of rice',
    parent_industries: [
      {
        id: 9,
        uri: 'growing-of-cereals-crops',
        name: 'Growing of cereals crops'
      }
    ],
    child_industries: []
  },
  {
    id: 12,
    uri: 'growing-of-vegetables',
    name: 'Growing of vegetables',
    parent_industries: [
      {
        id: 8,
        uri: 'growing-of-non-perennial-crops',
        name: 'Growing of non-perennial crops'
      }
    ],
    child_industries: [
      {
        id: 49,
        uri: 'growing-of-vegetables-in-the-open',
        name: 'Growing of vegetables in the open'
      },
      {
        id: 50,
        uri: 'growing-of-vegetables-in-a-greenhouse',
        name: 'Growing of vegetables in a greenhouse'
      }
    ]
  },
  {
    id: 50,
    uri: 'growing-of-vegetables-in-a-greenhouse',
    name: 'Growing of vegetables in a greenhouse',
    parent_industries: [
      {
        id: 12,
        uri: 'growing-of-vegetables',
        name: 'Growing of vegetables'
      }
    ],
    child_industries: []
  },
  {
    id: 49,
    uri: 'growing-of-vegetables-in-the-open',
    name: 'Growing of vegetables in the open',
    parent_industries: [
      {
        id: 12,
        uri: 'growing-of-vegetables',
        name: 'Growing of vegetables'
      }
    ],
    child_industries: []
  },
  {
    id: 5,
    uri: 'hunting',
    name: 'Hunting',
    parent_industries: [],
    child_industries: []
  },
  {
    id: 31,
    uri: 'inland-waterways-freight-transportation',
    name: 'Inland waterways freight transportation',
    parent_industries: [
      {
        id: 20,
        uri: 'water-freight-transportation',
        name: 'Water freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 33,
    uri: 'inland-waterways-passenger-transportation',
    name: 'Inland waterways passenger transportation',
    parent_industries: [
      {
        id: 24,
        uri: 'water-passenger-transportation',
        name: 'Water passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 40,
    uri: 'legal-services',
    name: 'Legal services',
    parent_industries: [],
    child_industries: []
  },
  {
    id: 35,
    uri: 'nonscheduled-air-freight-transportation',
    name: 'Nonscheduled air freight transportation',
    parent_industries: [
      {
        id: 17,
        uri: 'air-freight-transportation',
        name: 'Air freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 39,
    uri: 'nonscheduled-air-passenger-transportation',
    name: 'Nonscheduled air passenger transportation',
    parent_industries: [
      {
        id: 23,
        uri: 'air-passenger-transportation',
        name: 'Air passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 37,
    uri: 'nonscheduled-water-passenger-transportation',
    name: 'Nonscheduled water passenger transportation',
    parent_industries: [
      {
        id: 24,
        uri: 'water-passenger-transportation',
        name: 'Water passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 21,
    uri: 'passenger-transportation',
    name: 'Passenger transportation',
    parent_industries: [
      {
        id: 14,
        uri: 'transportation',
        name: 'Transportation'
      }
    ],
    child_industries: [
      {
        id: 22,
        uri: 'ground-passenger-transportation',
        name: 'Ground passenger transportation'
      },
      {
        id: 23,
        uri: 'air-passenger-transportation',
        name: 'Air passenger transportation'
      },
      {
        id: 24,
        uri: 'water-passenger-transportation',
        name: 'Water passenger transportation'
      },
      {
        id: 28,
        uri: 'space-passenger-transportation',
        name: 'Space passenger transportation'
      }
    ]
  },
  {
    id: 29,
    uri: 'pipeline-freight-transportation',
    name: 'Pipeline freight transportation',
    parent_industries: [
      {
        id: 19,
        uri: 'ground-freight-transportation',
        name: 'Ground freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 18,
    uri: 'rail-freight-transportation',
    name: 'Rail freight transportation',
    parent_industries: [
      {
        id: 19,
        uri: 'ground-freight-transportation',
        name: 'Ground freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 26,
    uri: 'rail-passenger-transportation',
    name: 'Rail passenger transportation',
    parent_industries: [
      {
        id: 22,
        uri: 'ground-passenger-transportation',
        name: 'Ground passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 51,
    uri: 'real-estate-activities',
    name: 'Real estate activities',
    parent_industries: [],
    child_industries: [
      {
        id: 52,
        uri: 'real-estate-activities-on-a-fee-or-contract-basis',
        name: 'Real estate activities on a fee or contract basis'
      },
      {
        id: 53,
        uri: 'real-estate-activities-with-own-or-leased-property',
        name: 'Real estate activities with own or leased property'
      }
    ]
  },
  {
    id: 52,
    uri: 'real-estate-activities-on-a-fee-or-contract-basis',
    name: 'Real estate activities on a fee or contract basis',
    parent_industries: [
      {
        id: 51,
        uri: 'real-estate-activities',
        name: 'Real estate activities'
      }
    ],
    child_industries: [
      {
        id: 54,
        uri: 'activities-of-real-estate-agencies',
        name: 'Activities of real estate agencies'
      },
      {
        id: 55,
        uri: 'activities-of-real-estate-brokers',
        name: 'Activities of real estate brokers'
      }
    ]
  },
  {
    id: 53,
    uri: 'real-estate-activities-with-own-or-leased-property',
    name: 'Real estate activities with own or leased property',
    parent_industries: [
      {
        id: 51,
        uri: 'real-estate-activities',
        name: 'Real estate activities'
      }
    ],
    child_industries: []
  },
  {
    id: 16,
    uri: 'road-freight-transportation',
    name: 'Road freight transportation',
    parent_industries: [
      {
        id: 19,
        uri: 'ground-freight-transportation',
        name: 'Ground freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 25,
    uri: 'road-passenger-transportation',
    name: 'Road passenger transportation',
    parent_industries: [
      {
        id: 22,
        uri: 'ground-passenger-transportation',
        name: 'Ground passenger transportation'
      }
    ],
    child_industries: [
      {
        id: 41,
        uri: 'road-passenger-transportation-by-buses',
        name: 'Road passenger transportation by buses'
      },
      {
        id: 45,
        uri: 'road-passenger-transportation-on-demand',
        name: 'Road passenger transportation on-demand'
      }
    ]
  },
  {
    id: 41,
    uri: 'road-passenger-transportation-by-buses',
    name: 'Road passenger transportation by buses',
    parent_industries: [
      {
        id: 25,
        uri: 'road-passenger-transportation',
        name: 'Road passenger transportation'
      }
    ],
    child_industries: [
      {
        id: 42,
        uri: 'road-passenger-transportation-by-public-buses',
        name: 'Road passenger transportation by public buses'
      },
      {
        id: 43,
        uri: 'road-passenger-transportation-by-rented-buses',
        name: 'Road passenger transportation by rented buses'
      }
    ]
  },
  {
    id: 42,
    uri: 'road-passenger-transportation-by-public-buses',
    name: 'Road passenger transportation by public buses',
    parent_industries: [
      {
        id: 41,
        uri: 'road-passenger-transportation-by-buses',
        name: 'Road passenger transportation by buses'
      }
    ],
    child_industries: [
      {
        id: 44,
        uri: 'road-passenger-transportation-by-public-buses-between-cities',
        name: 'Road passenger transportation by public buses between cities'
      }
    ]
  },
  {
    id: 44,
    uri: 'road-passenger-transportation-by-public-buses-between-cities',
    name: 'Road passenger transportation by public buses between cities',
    parent_industries: [
      {
        id: 42,
        uri: 'road-passenger-transportation-by-public-buses',
        name: 'Road passenger transportation by public buses'
      }
    ],
    child_industries: []
  },
  {
    id: 43,
    uri: 'road-passenger-transportation-by-rented-buses',
    name: 'Road passenger transportation by rented buses',
    parent_industries: [
      {
        id: 41,
        uri: 'road-passenger-transportation-by-buses',
        name: 'Road passenger transportation by buses'
      }
    ],
    child_industries: []
  },
  {
    id: 46,
    uri: 'road-passenger-transportation-by-taxi',
    name: 'Road passenger transportation by taxi',
    parent_industries: [
      {
        id: 45,
        uri: 'road-passenger-transportation-on-demand',
        name: 'Road passenger transportation on-demand'
      }
    ],
    child_industries: []
  },
  {
    id: 45,
    uri: 'road-passenger-transportation-on-demand',
    name: 'Road passenger transportation on-demand',
    parent_industries: [
      {
        id: 25,
        uri: 'road-passenger-transportation',
        name: 'Road passenger transportation'
      }
    ],
    child_industries: [
      {
        id: 46,
        uri: 'road-passenger-transportation-by-taxi',
        name: 'Road passenger transportation by taxi'
      }
    ]
  },
  {
    id: 34,
    uri: 'scheduled-air-freight-transportation',
    name: 'Scheduled air freight transportation',
    parent_industries: [
      {
        id: 17,
        uri: 'air-freight-transportation',
        name: 'Air freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 38,
    uri: 'scheduled-air-passenger-transportation',
    name: 'Scheduled air passenger transportation',
    parent_industries: [
      {
        id: 23,
        uri: 'air-passenger-transportation',
        name: 'Air passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 36,
    uri: 'scheduled-water-passenger-transportation',
    name: 'Scheduled water passenger transportation',
    parent_industries: [
      {
        id: 24,
        uri: 'water-passenger-transportation',
        name: 'Water passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 30,
    uri: 'sea-freight-transportation',
    name: 'Sea freight transportation',
    parent_industries: [
      {
        id: 20,
        uri: 'water-freight-transportation',
        name: 'Water freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 32,
    uri: 'sea-passenger-transportation',
    name: 'Sea passenger transportation',
    parent_industries: [
      {
        id: 24,
        uri: 'water-passenger-transportation',
        name: 'Water passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 48,
    uri: 'software-development',
    name: 'Software development',
    parent_industries: [
      {
        id: 47,
        uri: 'technical-services',
        name: 'Technical services'
      }
    ],
    child_industries: []
  },
  {
    id: 27,
    uri: 'space-freight-transportation',
    name: 'Space freight transportation',
    parent_industries: [
      {
        id: 15,
        uri: 'freight-transportation',
        name: 'Freight transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 28,
    uri: 'space-passenger-transportation',
    name: 'Space passenger transportation',
    parent_industries: [
      {
        id: 21,
        uri: 'passenger-transportation',
        name: 'Passenger transportation'
      }
    ],
    child_industries: []
  },
  {
    id: 47,
    uri: 'technical-services',
    name: 'Technical services',
    parent_industries: [],
    child_industries: [
      {
        id: 48,
        uri: 'software-development',
        name: 'Software development'
      }
    ]
  },
  {
    id: 14,
    uri: 'transportation',
    name: 'Transportation',
    parent_industries: [],
    child_industries: [
      {
        id: 15,
        uri: 'freight-transportation',
        name: 'Freight transportation'
      },
      {
        id: 21,
        uri: 'passenger-transportation',
        name: 'Passenger transportation'
      }
    ]
  },
  {
    id: 20,
    uri: 'water-freight-transportation',
    name: 'Water freight transportation',
    parent_industries: [
      {
        id: 15,
        uri: 'freight-transportation',
        name: 'Freight transportation'
      }
    ],
    child_industries: [
      {
        id: 30,
        uri: 'sea-freight-transportation',
        name: 'Sea freight transportation'
      },
      {
        id: 31,
        uri: 'inland-waterways-freight-transportation',
        name: 'Inland waterways freight transportation'
      }
    ]
  },
  {
    id: 24,
    uri: 'water-passenger-transportation',
    name: 'Water passenger transportation',
    parent_industries: [
      {
        id: 21,
        uri: 'passenger-transportation',
        name: 'Passenger transportation'
      }
    ],
    child_industries: [
      {
        id: 32,
        uri: 'sea-passenger-transportation',
        name: 'Sea passenger transportation'
      },
      {
        id: 33,
        uri: 'inland-waterways-passenger-transportation',
        name: 'Inland waterways passenger transportation'
      },
      {
        id: 36,
        uri: 'scheduled-water-passenger-transportation',
        name: 'Scheduled water passenger transportation'
      },
      {
        id: 37,
        uri: 'nonscheduled-water-passenger-transportation',
        name: 'Nonscheduled water passenger transportation'
      }
    ]
  }
]
