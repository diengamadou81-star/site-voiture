// ============================================
// DONNÉES MOCQUÉES — 15 VÉHICULES DE PRESTIGE
// ============================================

export const cars = [
  {
    id: 1,
    marque: "BMW",
    modele: "Série 5",
    annee: 2023,
    prix: 54900,
    kilometrage: 12000,
    carburant: "Hybride",
    boite: "Automatique",
    type: "Berline",
    puissance: "252 ch",
    couleur: "Noir Saphir",
    featured: true,
    description: "La BMW Série 5 incarne la perfection de l'ingénierie bavaroise. Dotée d'une motorisation hybride rechargeable de 252 ch, elle offre une conduite dynamique et efficiente. Son intérieur raffiné en cuir Merino, son système iDrive 8 et ses assistances à la conduite de dernière génération en font la berline de référence dans sa catégorie. Chaque détail a été pensé pour allier performance et luxe au quotidien.",
    images: [
      "https://picsum.photos/seed/bmw5-2023/800/500",
      "https://picsum.photos/seed/bmw5-int/800/500",
      "https://picsum.photos/seed/bmw5-side/800/500"
    ],
    consommation: "1.6 L/100 km",
    emissions: "37 g/km CO₂"
  },
  {
    id: 2,
    marque: "Mercedes",
    modele: "Classe E",
    annee: 2023,
    prix: 62500,
    kilometrage: 8500,
    carburant: "Diesel",
    boite: "Automatique",
    type: "Berline",
    puissance: "265 ch",
    couleur: "Argent Iridium",
    featured: true,
    description: "La Mercedes Classe E représente l'élégance allemande dans toute sa splendeur. Son moteur diesel de 265 ch offre des performances remarquables tout en maintenant une consommation maîtrisée. L'habitacle MBUX de nouvelle génération avec ses écrans panoramiques, ses matériaux nobles et ses systèmes de massage des sièges en font un véritable salon roulant. La suspension pneumatique E-ACTIVE BODY CONTROL assure un confort souverain.",
    images: [
      "https://picsum.photos/seed/merc-e-2023/800/500",
      "https://picsum.photos/seed/merc-e-int/800/500",
      "https://picsum.photos/seed/merc-e-rear/800/500"
    ],
    consommation: "5.8 L/100 km",
    emissions: "152 g/km CO₂"
  },
  {
    id: 3,
    marque: "Audi",
    modele: "Q8 e-tron",
    annee: 2024,
    prix: 89000,
    kilometrage: 3200,
    carburant: "Électrique",
    boite: "Automatique",
    type: "SUV",
    puissance: "408 ch",
    couleur: "Bleu Glacier",
    featured: true,
    description: "L'Audi Q8 e-tron représente l'avenir du SUV premium. Avec ses deux moteurs électriques développant 408 ch en mode boost, elle propulse ses 2,5 tonnes de 0 à 100 km/h en 5,6 secondes. Autonomie de 530 km, recharge rapide DC jusqu'à 170 kW. L'intérieur Audi Virtual Cockpit Plus, les sièges sport ventilés et massants en cuir Valcona, ainsi que le système Bang & Olufsen 3D surround créent une expérience sensorielle incomparable.",
    images: [
      "https://picsum.photos/seed/audi-q8/800/500",
      "https://picsum.photos/seed/audi-q8-int/800/500",
      "https://picsum.photos/seed/audi-q8-rear/800/500"
    ],
    consommation: "0 L/100 km",
    emissions: "0 g/km CO₂"
  },
  {
    id: 4,
    marque: "Tesla",
    modele: "Model S Plaid",
    annee: 2023,
    prix: 129000,
    kilometrage: 5600,
    carburant: "Électrique",
    boite: "Automatique",
    type: "Berline",
    puissance: "1020 ch",
    couleur: "Rouge Multi-Coat",
    featured: false,
    description: "La Tesla Model S Plaid est tout simplement la voiture de série la plus rapide jamais produite. Avec ses trois moteurs électriques développant 1020 ch, elle catapulte ses occupants de 0 à 100 km/h en 2,1 secondes. L'écran central de 17 pouces, le volant yoke inspiré de l'aviation, l'Autopilot et les mises à jour OTA en font une technologie vivante. Autonomie de 600 km en cycle WLTP.",
    images: [
      "https://picsum.photos/seed/tesla-s-plaid/800/500",
      "https://picsum.photos/seed/tesla-int-2023/800/500",
      "https://picsum.photos/seed/tesla-s-side/800/500"
    ],
    consommation: "0 L/100 km",
    emissions: "0 g/km CO₂"
  },
  {
    id: 5,
    marque: "Porsche",
    modele: "Cayenne GTS",
    annee: 2023,
    prix: 118000,
    kilometrage: 9800,
    carburant: "Essence",
    boite: "Automatique",
    type: "SUV",
    puissance: "460 ch",
    couleur: "Noir Jet",
    featured: false,
    description: "Le Porsche Cayenne GTS incarne la fusion parfaite entre un SUV polyvalent et une supercar. Son moteur V8 biturbo de 460 ch, associé à la boîte Tiptronic S à 8 rapports et aux roues arrière directrices, offre une agilité stupéfiante. La suspension pneumatique à trois chambres avec PDCC Sport, les freins céramique PCCB et le mode GTS avec son échappement sport sport lui confèrent une personnalité radicale et distincte.",
    images: [
      "https://picsum.photos/seed/porsche-cayenne-gts/800/500",
      "https://picsum.photos/seed/porsche-int/800/500",
      "https://picsum.photos/seed/porsche-rear/800/500"
    ],
    consommation: "12.3 L/100 km",
    emissions: "279 g/km CO₂"
  },
  {
    id: 6,
    marque: "Volkswagen",
    modele: "Golf R",
    annee: 2022,
    prix: 47500,
    kilometrage: 18000,
    carburant: "Essence",
    boite: "DSG 7",
    type: "Citadine",
    puissance: "320 ch",
    couleur: "Gris Nardo",
    featured: false,
    description: "La Volkswagen Golf R est l'aboutissement de 50 ans d'excellence sportive. Son moteur TSI 2.0 de 320 ch, la transmission intégrale 4Motion avec Torque Vectoring, et les modes de conduite Sport, Race et Drift en font une compacte extrêmement capable. Les jantes Pretoria 19 pouces, les étriers de frein bleus emblématiques et l'aileron arrière intégré lui donnent une présence visuelle indéniable tout en restant discrète.",
    images: [
      "https://picsum.photos/seed/golf-r-2022/800/500",
      "https://picsum.photos/seed/golf-r-int/800/500",
      "https://picsum.photos/seed/golf-r-front/800/500"
    ],
    consommation: "8.4 L/100 km",
    emissions: "190 g/km CO₂"
  },
  {
    id: 7,
    marque: "Peugeot",
    modele: "508 PSE",
    annee: 2022,
    prix: 58000,
    kilometrage: 22000,
    carburant: "Hybride",
    boite: "Automatique",
    type: "Berline",
    puissance: "360 ch",
    couleur: "Gris Platinium",
    featured: false,
    description: "La Peugeot 508 PSE (Peugeot Sport Engineered) est le manifeste sportif du lion. Première berline haute performance hybride rechargeable de la marque, elle combine un moteur essence PureTech 200 ch et deux moteurs électriques pour un total de 360 ch avec transmission intégrale e-AWD. Le i-Cockpit de 3e génération, la sellerie Alcantara et les inserts en acier brossé créent un habitacle sportif et raffiné.",
    images: [
      "https://picsum.photos/seed/peugeot-508-pse/800/500",
      "https://picsum.photos/seed/peugeot-int/800/500",
      "https://picsum.photos/seed/peugeot-rear/800/500"
    ],
    consommation: "2.1 L/100 km",
    emissions: "49 g/km CO₂"
  },
  {
    id: 8,
    marque: "BMW",
    modele: "M3 Competition",
    annee: 2023,
    prix: 97500,
    kilometrage: 6200,
    carburant: "Essence",
    boite: "Automatique",
    type: "Berline",
    puissance: "510 ch",
    couleur: "Bleu Sao Paulo",
    featured: false,
    description: "La BMW M3 Competition xDrive est l'icône de la berline sportive allemande portée à son paroxysme. Son six-cylindres en ligne S58 de 510 ch, la boîte M Steptronic à 8 rapports et la transmission intégrale M xDrive permettent d'abattre le 0 à 100 km/h en 3,5 secondes. Les sièges M Pro en cuir Merino, le volant M et les étriers M Compound freins bleus confèrent une atmosphère de cockpit de compétition.",
    images: [
      "https://picsum.photos/seed/bmw-m3-comp/800/500",
      "https://picsum.photos/seed/bmw-m3-int/800/500",
      "https://picsum.photos/seed/bmw-m3-side/800/500"
    ],
    consommation: "10.8 L/100 km",
    emissions: "245 g/km CO₂"
  },
  {
    id: 9,
    marque: "Audi",
    modele: "RS6 Avant",
    annee: 2022,
    prix: 112000,
    kilometrage: 15400,
    carburant: "Hybride",
    boite: "Automatique",
    type: "Berline",
    puissance: "600 ch",
    couleur: "Gris Kemora",
    featured: false,
    description: "L'Audi RS6 Avant est le break de sport ultime, alliant l'utilité d'un break avec les performances d'une supercar. Son V8 biturbo TFSI 4.0 de 600 ch avec système mild-hybrid 48V catapulte ce break de 2 tonnes de 0 à 100 km/h en 3,6 secondes. Les roues 22 pouces, la suspension active RS, les freins céramique optionnels et le Torque Splitter arrière en font une machine polyvalente sans compromis.",
    images: [
      "https://picsum.photos/seed/audi-rs6/800/500",
      "https://picsum.photos/seed/audi-rs6-int/800/500",
      "https://picsum.photos/seed/audi-rs6-rear/800/500"
    ],
    consommation: "11.5 L/100 km",
    emissions: "261 g/km CO₂"
  },
  {
    id: 10,
    marque: "Mercedes",
    modele: "AMG GT 63 S",
    annee: 2022,
    prix: 168000,
    kilometrage: 11200,
    carburant: "Essence",
    boite: "Automatique",
    type: "Coupé",
    puissance: "639 ch",
    couleur: "Blanc Diamant",
    featured: false,
    description: "La Mercedes-AMG GT 63 S 4MATIC+ est le summum du Grand Tourisme allemand. Son V8 biturbo M177 de 639 ch, associé à la transmission intégrale 4MATIC+ variable et aux roues arrière directrices, établit de nouvelles références de performance et de polyvalence. L'habitacle AMG Performance en Nappa et Microfibre, l'écran MBUX avec AMG Track Pace, et le système d'échappement actif Burmester créent une expérience multisensorielle inoubliable.",
    images: [
      "https://picsum.photos/seed/amg-gt63/800/500",
      "https://picsum.photos/seed/amg-int/800/500",
      "https://picsum.photos/seed/amg-rear/800/500"
    ],
    consommation: "12.9 L/100 km",
    emissions: "292 g/km CO₂"
  },
  {
    id: 11,
    marque: "Toyota",
    modele: "GR Supra",
    annee: 2023,
    prix: 64900,
    kilometrage: 7800,
    carburant: "Essence",
    boite: "Automatique",
    type: "Coupé",
    puissance: "387 ch",
    couleur: "Jaune Renaissance",
    featured: false,
    description: "La Toyota GR Supra est le renouveau d'une légende. Son six-cylindres en ligne BMW B58 de 387 ch, la boîte automatique ZF 8 rapports et la répartition des masses quasi-parfaite 50/50 en font une icône de la conduite sportive. L'Active Sound Generator, le mode Track, les étriers Brembo et la suspension à double triangulation sont ceux d'une vraie voiture de sport. Un équilibre parfait entre nostalgie et modernité.",
    images: [
      "https://picsum.photos/seed/toyota-supra/800/500",
      "https://picsum.photos/seed/supra-int/800/500",
      "https://picsum.photos/seed/supra-side/800/500"
    ],
    consommation: "9.6 L/100 km",
    emissions: "218 g/km CO₂"
  },
  {
    id: 12,
    marque: "Renault",
    modele: "Mégane E-Tech",
    annee: 2023,
    prix: 38500,
    kilometrage: 14000,
    carburant: "Électrique",
    boite: "Automatique",
    type: "SUV",
    puissance: "220 ch",
    couleur: "Vert Cédrat",
    featured: false,
    description: "La Renault Mégane E-Tech Electrique incarne le renouveau de la marque dans l'ère électrique. Sa batterie de 60 kWh offre une autonomie réelle de 470 km, et la recharge DC rapide à 130 kW permet de récupérer 150 km en 25 minutes. Le cockpit OpenR avec ses deux écrans de 12 pouces, le son de synthèse Jean-Michel Jarre et les matières éco-responsables de l'habitacle témoignent d'un design tourné vers le futur.",
    images: [
      "https://picsum.photos/seed/renault-megane-e/800/500",
      "https://picsum.photos/seed/megane-int/800/500",
      "https://picsum.photos/seed/megane-rear/800/500"
    ],
    consommation: "0 L/100 km",
    emissions: "0 g/km CO₂"
  },
  {
    id: 13,
    marque: "Porsche",
    modele: "911 Carrera 4S",
    annee: 2023,
    prix: 139500,
    kilometrage: 4100,
    carburant: "Essence",
    boite: "PDK 8",
    type: "Coupé",
    puissance: "450 ch",
    couleur: "Argent GT",
    featured: false,
    description: "La Porsche 911 Carrera 4S est la définition même du plaisir de conduire. Son flat-six boxer 3.0 biturbo de 450 ch, la boîte PDK à 8 rapports et la traction intégrale Porsche Traction Management (PTM) offrent des performances époustouflantes en toutes conditions. La silhouette intemporelle de la 911, le Sport Chrono Package, les freins PSCB et le PASM Sport font de cette voiture un phénomène à chaque utilisation.",
    images: [
      "https://picsum.photos/seed/porsche-911-4s/800/500",
      "https://picsum.photos/seed/porsche-911-int/800/500",
      "https://picsum.photos/seed/porsche-911-rear/800/500"
    ],
    consommation: "11.0 L/100 km",
    emissions: "250 g/km CO₂"
  },
  {
    id: 14,
    marque: "Tesla",
    modele: "Model X Long Range",
    annee: 2023,
    prix: 107000,
    kilometrage: 9300,
    carburant: "Électrique",
    boite: "Automatique",
    type: "SUV",
    puissance: "670 ch",
    couleur: "Blanc Nacré",
    featured: false,
    description: "Le Tesla Model X Long Range est le SUV électrique de référence pour les familles exigeantes. Ses portes papillon emblématiques, son système Autopilot FSD (Full Self Driving), et son autonomie de 560 km en font le compagnon idéal des grands voyages. L'écran de 17 pouces orientable, le toit panoramique en verre, les 7 places et le Biodefense Mode HEPA offrent un niveau d'équipement et de sécurité inégalé dans cette catégorie.",
    images: [
      "https://picsum.photos/seed/tesla-model-x/800/500",
      "https://picsum.photos/seed/tesla-x-int/800/500",
      "https://picsum.photos/seed/tesla-x-doors/800/500"
    ],
    consommation: "0 L/100 km",
    emissions: "0 g/km CO₂"
  },
  {
    id: 15,
    marque: "Peugeot",
    modele: "E-3008",
    annee: 2024,
    prix: 44990,
    kilometrage: 1800,
    carburant: "Électrique",
    boite: "Automatique",
    type: "SUV",
    puissance: "213 ch",
    couleur: "Bleu Obsession",
    featured: false,
    description: "Le Peugeot E-3008 inaugure une nouvelle ère pour la marque au lion. Son i-Cockpit révolutionnaire avec écran incurvé panoramique de 21 pouces, ses matériaux nobles recyclés et ses assemblages artisanaux positionnent ce SUV électrique dans la catégorie premium. Avec 700 km d'autonomie en version Grande Autonomie, la recharge rapide de 160 kW et les quatre modes de conduite électrique, il redéfinit le concept du SUV familial haut de gamme.",
    images: [
      "https://picsum.photos/seed/peugeot-e3008/800/500",
      "https://picsum.photos/seed/e3008-int/800/500",
      "https://picsum.photos/seed/e3008-rear/800/500"
    ],
    consommation: "0 L/100 km",
    emissions: "0 g/km CO₂"
  }
]

// Récupère les voitures à la une
export const featuredCars = cars.filter(car => car.featured)

// Liste des marques disponibles
export const marques = [...new Set(cars.map(car => car.marque))].sort()

// Liste des types de véhicules
export const types = [...new Set(cars.map(car => car.type))].sort()

// Prix min et max dans le catalogue
export const prixMin = Math.min(...cars.map(car => car.prix))
export const prixMax = Math.max(...cars.map(car => car.prix))
