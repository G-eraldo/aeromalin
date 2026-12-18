export const airportLinks = [
  {
    name: 'Paris-Beauvais',
    iata: 'BVA',
    to: '/paris-beauvais',
    summary: 'Comparez les parkings P1 à P4, les parkings privés et les navettes depuis Paris.',
    guides: [
      { slug: 'parking-p4', label: 'Parking officiel P4' },
      { slug: 'parking-sans-cles', label: 'Stationner sans laisser ses clés' },
      { slug: 'navette-paris', label: 'Navettes Aérobus et Flibco' },
      { slug: 'vol-matinal', label: 'Arriver à 4 h du matin' },
      { slug: 'avis-jt-parking', label: 'Avis sur JT Parking' },
      { slug: 'avis-air-parking', label: 'Avis sur Air Parking BVA' }
    ]
  },
  {
    name: 'Marseille-Provence',
    iata: 'MRS',
    to: '/marseille-provence',
    summary: 'Comparez les parkings de Marignane et la navette A1 depuis Marseille Saint-Charles.',
    guides: [
      { slug: 'parking-p1', label: 'Parking P1 au Terminal 1' },
      { slug: 'parking-eco-super-eco', label: 'Éco, Super Éco et P4' },
      { slug: 'code-promo-cheque-parking', label: 'Code promo et Chèque Parking' },
      { slug: 'parking-sans-cles', label: 'Stationner sans laisser ses clés' }
    ]
  }
]
