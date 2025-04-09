# Create German soccer leagues
bundesliga = League.create!(name: 'Bundesliga', tier: 1)
bundesliga2 = League.create!(name: '2. Bundesliga', tier: 2)
liga3 = League.create!(name: '3. Liga', tier: 3)

# Create Bundesliga clubs
Club.create!([
  {
    name: 'FC Bayern München',
    founded: 1900,
    city: 'München',
    stadium: 'Allianz Arena',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg',
    league: bundesliga
  },
  {
    name: 'Borussia Dortmund',
    founded: 1909,
    city: 'Dortmund',
    stadium: 'Signal Iduna Park',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg',
    league: bundesliga
  },
  {
    name: 'RB Leipzig',
    founded: 2009,
    city: 'Leipzig',
    stadium: 'Red Bull Arena',
    logo: 'https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg',
    league: bundesliga
  },
  {
    name: 'Bayer 04 Leverkusen',
    founded: 1904,
    city: 'Leverkusen',
    stadium: 'BayArena',
    logo: 'https://upload.wikimedia.org/wikipedia/en/5/59/Bayer_04_Leverkusen_logo.svg',
    league: bundesliga
  },
  {
    name: 'Eintracht Frankfurt',
    founded: 1899,
    city: 'Frankfurt',
    stadium: 'Deutsche Bank Park',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Eintracht_Frankfurt_Logo.svg',
    league: bundesliga
  }
])

# Create 2. Bundesliga clubs
Club.create!([
  {
    name: 'Hamburger SV',
    founded: 1887,
    city: 'Hamburg',
    stadium: 'Volksparkstadion',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/66/HSV-Logo.svg',
    league: bundesliga2
  },
  {
    name: 'FC St. Pauli',
    founded: 1910,
    city: 'Hamburg',
    stadium: 'Millerntor-Stadion',
    logo: 'https://upload.wikimedia.org/wikipedia/en/a/a9/FC_St_Pauli_logo.svg',
    league: bundesliga2
  },
  {
    name: 'Hertha BSC',
    founded: 1892,
    city: 'Berlin',
    stadium: 'Olympiastadion',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/81/Hertha_BSC_Logo_2012.svg',
    league: bundesliga2
  }
])

# Create 3. Liga clubs
Club.create!([
  {
    name: 'Dynamo Dresden',
    founded: 1953,
    city: 'Dresden',
    stadium: 'Rudolf-Harbig-Stadion',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/SG_Dynamo_Dresden_logo.svg',
    league: liga3
  },
  {
    name: '1860 München',
    founded: 1860,
    city: 'München',
    stadium: 'Grünwalder Stadion',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/TSV_1860_M%C3%BCnchen.svg',
    league: liga3
  }
])

puts "Created #{League.count} leagues and #{Club.count} clubs"
