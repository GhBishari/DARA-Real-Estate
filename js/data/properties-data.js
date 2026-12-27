/**
 * DARA Real Estate — Demonstration Property Catalog
 * Realistic fictional portfolio covering Villas, Apartments, Land, and Commercial properties.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  function u(id, w) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + (w || 900) + '&q=75';
  }

  DARA.demoProperties = [
    {
      id: 'prop-101',
      referenceNumber: 'DARA-VL-101',
      title: 'The Limestone Pavilion Villa',
      type: 'Villas',
      location: 'Jumeirah Bay Crescent',
      city: 'Coastal District',
      price: 3850000,
      area: 740,
      bedrooms: 5,
      bathrooms: 6,
      yearBuilt: 2025,
      status: 'Published',
      featured: true,
      createdAt: '2026-12-18',
      mainImage: u('photo-1600585154340-be6161a56a0c'),
      gallery: [
        u('photo-1600585154340-be6161a56a0c'),
        u('photo-1600607687939-ce8a6c25118c'),
        u('photo-1616594039964-ae9021a400a0'),
        u('photo-1540555700478-4be289fbecef')
      ],
      summary: 'Cantilevered travertine residence with private courtyard pool and panoramic sea horizon views.',
      description: 'Positioned along a quiet private crescent, The Limestone Pavilion Villa pairs disciplined geometric volumes with warm travertine cladding and expansive timber overhangs. Floor-to-ceiling low-iron glass walls open the double-height living gallery directly onto a tranquil lap pool and shaded limestone dining loggia.',
      specifications: {
        plotArea: '1,180 m\u00B2',
        floors: '2 Levels + Rooftop Terrace',
        parking: '3 Covered Bays',
        orientation: 'Southwest Coastal Aspect',
        energyRating: 'Class A Passive Shading',
        tenure: 'Freehold Ownership'
      },
      amenities: [
        'Heated Infinity Lap Pool',
        'Double-Height Living Gallery',
        'Chef Show Kitchen & Scullery',
        'Private Landscaped Courtyard',
        'Smart Climate & Lighting Controls',
        'Dedicated Staff Quarters',
        'Private Study & Library',
        '24/7 Gated Perimeter Security'
      ],
      advisor: {
        name: 'Layla Al-Mansoor',
        role: 'Senior Private Client Advisor',
        initials: 'LM',
        email: 'layla.advisory@dara-realestate.example',
        phone: '+971 4 550 8421'
      }
    },
    {
      id: 'prop-102',
      referenceNumber: 'DARA-AP-102',
      title: 'Atelier Sky Penthouse',
      type: 'Apartments',
      location: 'Opera Boulevard Residence',
      city: 'Cultural Quarter',
      price: 2150000,
      area: 365,
      bedrooms: 3,
      bathrooms: 4,
      yearBuilt: 2025,
      status: 'Published',
      featured: true,
      createdAt: '2026-12-15',
      mainImage: u('photo-1502672260266-1c1ef2d93688'),
      gallery: [
        u('photo-1502672260266-1c1ef2d93688'),
        u('photo-1556911220-e15b29be8c8f'),
        u('photo-1560448204-e02f11c3d0e2'),
        u('photo-1616594039964-ae9021a400a0')
      ],
      summary: 'Full-floor corner penthouse bathed in natural light with bespoke oak millwork and skyline terrace.',
      description: 'Occupying the penultimate crown of Opera Boulevard Residence, the Atelier Sky Penthouse is conceived as an urban gallery for calm living. Wide-plank smoked oak flooring, honed marble counters, and acoustic triple glazing frame uninterrupted views of the cultural skyline.',
      specifications: {
        floorLevel: 'Level 28 (Private Lift)',
        terraceArea: '68 m\u00B2 Wrap Terrace',
        parking: '2 Dedicated EV Bays',
        orientation: 'North-East Panorama',
        concierge: '24-Hour Residence Concierge',
        tenure: 'Freehold Ownership'
      },
      amenities: [
        'Private Direct-Key Elevator',
        'Wrap-Around Dining Terrace',
        'Bespoke Oak Kitchen Joinery',
        'Private Wine & Beverage Pantry',
        'Residents Wellness Spa & Gym',
        'Acoustic Triple-Glazed Windows',
        'Valet & Concierge Desk',
        'EV Fast Charging Allocation'
      ],
      advisor: {
        name: 'Tariq Haddad',
        role: 'Director of Urban Residences',
        initials: 'TH',
        email: 'tariq.advisory@dara-realestate.example',
        phone: '+971 4 550 8422'
      }
    },
    {
      id: 'prop-103',
      referenceNumber: 'DARA-VL-103',
      title: 'Casa Solis Courtyard Estate',
      type: 'Villas',
      location: 'Palm Hills Reserve',
      city: 'Garden Enclave',
      price: 4950000,
      area: 920,
      bedrooms: 6,
      bathrooms: 7,
      yearBuilt: 2024,
      status: 'Published',
      featured: true,
      createdAt: '2026-12-11',
      mainImage: u('photo-1613490493576-7fde63acd811'),
      gallery: [
        u('photo-1613490493576-7fde63acd811'),
        u('photo-1512917774080-9991f1c4c750'),
        u('photo-1600585154526-990dced4db0d'),
        u('photo-1618221195710-dd6b41faaea6')
      ],
      summary: 'Architectural sanctuary built around olive courtyards, sunken reflection pools, and sunlit terraces.',
      description: 'Inspired by timeless Mediterranean courtyard estates, Casa Solis unfolds across three interconnected pavilions linked by glass colonnades. Every principal suite gazes onto mature olive gardens and a heated salt-mineral pool designed for year-round indoor-outdoor living.',
      specifications: {
        plotArea: '1,650 m\u00B2',
        floors: '2 Levels + Garden Pavilion',
        parking: '4 Garage Bays',
        orientation: 'South Garden Aspect',
        energyRating: 'Solar-Integrated Roof',
        tenure: 'Freehold Ownership'
      },
      amenities: [
        'Salt-Mineral Infinity Pool',
        'Detached Guest Pavilion',
        'Outdoor Travertine Kitchen',
        'Private Screening Lounge',
        'Home Wellness Sauna & Plunge',
        'Automated Irrigation Gardens',
        'Underfloor Hydronic Heating',
        'Private Security Gatehouse'
      ],
      advisor: {
        name: 'Layla Al-Mansoor',
        role: 'Senior Private Client Advisor',
        initials: 'LM',
        email: 'layla.advisory@dara-realestate.example',
        phone: '+971 4 550 8421'
      }
    },
    {
      id: 'prop-104',
      referenceNumber: 'DARA-CM-104',
      title: 'Aurelia Flagship Commercial Tower',
      type: 'Commercial',
      location: 'Financial Exchange Corridor',
      city: 'Central Business District',
      price: 6400000,
      area: 1450,
      bedrooms: null,
      bathrooms: 6,
      yearBuilt: 2025,
      status: 'Published',
      featured: false,
      createdAt: '2026-12-08',
      mainImage: u('photo-1486406146926-c627a92ad1ab'),
      gallery: [
        u('photo-1486406146926-c627a92ad1ab'),
        u('photo-1497366216548-37526070297c'),
        u('photo-1497366811353-6870744d04b2'),
        u('photo-1554435493-93422e8220c8')
      ],
      summary: 'Grade-A architectural headquarters wing featuring double-height reception and column-free floorplates.',
      description: 'Positioned at the heart of the Financial Exchange Corridor, this multi-floor Grade-A commercial asset offers institutional prestige and flexible spatial planning. Designed with curtain-wall daylight harvesting, executive boardroom suites, and LEED Gold target infrastructure.',
      specifications: {
        zoning: 'Grade-A Commercial HQ',
        floors: '3 Contiguous Levels',
        parking: '18 Basement Bays',
        ceilingHeight: '3.9m Clear Slab',
        connectivity: 'Dual Fiber Redundancy',
        tenure: 'Commercial Freehold'
      },
      amenities: [
        'Double-Height Stone Reception',
        'Executive Boardroom Suites',
        'Column-Free Structural Grid',
        'Access-Controlled Turnstiles',
        'Dedicated VIP Basement Parking',
        'Backup Generator Infrastructure',
        'Terrace Breakout Lounge',
        'Retail Ground Promenade Access'
      ],
      advisor: {
        name: 'Kareem Nassar',
        role: 'Commercial & Investment Lead',
        initials: 'KN',
        email: 'kareem.advisory@dara-realestate.example',
        phone: '+971 4 550 8425'
      }
    },
    {
      id: 'prop-105',
      referenceNumber: 'DARA-LN-105',
      title: 'Horizon Point Coastal Parcel',
      type: 'Land',
      location: 'Saffron Peninsula Cliffs',
      city: 'Northern Coastline',
      price: 1890000,
      area: 4200,
      bedrooms: null,
      bathrooms: null,
      yearBuilt: null,
      status: 'Published',
      featured: false,
      createdAt: '2026-12-05',
      mainImage: u('photo-1507525428034-b723cf961d3e'),
      gallery: [
        u('photo-1507525428034-b723cf961d3e'),
        u('photo-1506744038136-46273834b3fb'),
        u('photo-1464822759023-fed622ff2c3b')
      ],
      summary: 'Elevated coastal development land with approved residential villa zoning and unobstructed sunset vistas.',
      description: 'An exceptional headland parcel spanning 4,200 square meters above a sheltered limestone cove. Full utility conduits, paved private road access, and preliminary architectural massing studies for a flagship coastal estate are included in the ownership dossier.',
      specifications: {
        zoning: 'Low-Density Residential Estate',
        frontage: '64m Coastal Edge',
        topography: 'Gently Terraced Ridge',
        utilities: 'Power, Water & Fiber Ready',
        maxHeight: '2 Levels (9.5m)',
        tenure: 'Freehold Land Title'
      },
      amenities: [
        'Direct Coastal Horizon Exposure',
        'Completed Geotechnical Survey',
        'Underground Utility Connections',
        'Paved Private Approach Road',
        'Architectural Massing Concept',
        'Protected View Corridor Covenant'
      ],
      advisor: {
        name: 'Kareem Nassar',
        role: 'Commercial & Investment Lead',
        initials: 'KN',
        email: 'kareem.advisory@dara-realestate.example',
        phone: '+971 4 550 8425'
      }
    },
    {
      id: 'prop-106',
      referenceNumber: 'DARA-AP-106',
      title: 'The Mercer Loft Residence',
      type: 'Apartments',
      location: 'Gallery Quarter West',
      city: 'Arts District',
      price: 1240000,
      area: 215,
      bedrooms: 2,
      bathrooms: 3,
      yearBuilt: 2024,
      status: 'Published',
      featured: false,
      createdAt: '2026-12-01',
      mainImage: u('photo-1560448204-e02f11c3d0e2'),
      gallery: [
        u('photo-1560448204-e02f11c3d0e2'),
        u('photo-1502672260266-1c1ef2d93688'),
        u('photo-1556911220-e15b29be8c8f')
      ],
      summary: 'Architectural corner loft with exposed limestone walls, bespoke cabinetry, and private loggia.',
      description: 'Tucked within a boutique twelve-residence architectural building in the Arts District, The Mercer Loft offers generous ceiling volumes and calm natural textures. Sunlight streams through bronze-framed windows onto curated living and dining quarters.',
      specifications: {
        floorLevel: 'Level 6 Corner Suite',
        terraceArea: '24 m\u00B2 Recessed Loggia',
        parking: '1 Basement Bay + Storage',
        orientation: 'West Sunset Aspect',
        buildingScale: '12 Boutique Residences',
        tenure: 'Freehold Ownership'
      },
      amenities: [
        'Bronze-Framed Gallery Windows',
        'Integrated Miele Kitchen Suite',
        'Private Storage Vault',
        'Residents Rooftop Reading Garden',
        '24/7 Keyless Video Entry',
        'Acoustic Timber Flooring'
      ],
      advisor: {
        name: 'Tariq Haddad',
        role: 'Director of Urban Residences',
        initials: 'TH',
        email: 'tariq.advisory@dara-realestate.example',
        phone: '+971 4 550 8422'
      }
    },
    {
      id: 'prop-107',
      referenceNumber: 'DARA-VL-107',
      title: 'Villa Alabaster Ridge',
      type: 'Villas',
      location: 'Canyon Crest Sanctuary',
      city: 'Highland District',
      price: 3120000,
      area: 610,
      bedrooms: 4,
      bathrooms: 5,
      yearBuilt: 2026,
      status: 'Published',
      featured: false,
      createdAt: '2026-11-26',
      mainImage: u('photo-1564013799919-ab600027ffc6'),
      gallery: [
        u('photo-1564013799919-ab600027ffc6'),
        u('photo-1600596542815-ffad4c1539a9'),
        u('photo-1600566753376-12c8ab7fb75b')
      ],
      summary: 'Minimalist white plaster and cedar residence overlooking serene terraced canyon gardens.',
      description: 'Villa Alabaster Ridge celebrates architectural restraint: crisp plaster planes, hand-oiled cedar soffits, and seamless indoor-outdoor thresholds. Designed for serene family living and effortless hosting across split-level entertaining terraces.',
      specifications: {
        plotArea: '980 m\u00B2',
        floors: '2 Levels',
        parking: '3 Enclosed Bays',
        orientation: 'East Morning Light',
        energyRating: 'Triple Glazed + Solar',
        tenure: 'Freehold Ownership'
      },
      amenities: [
        'Terraced Plunge & Lap Pool',
        'Sunken Outdoor Fire Courtyard',
        'Natural Limestone Primary Bath',
        'Walk-In Dressing Gallery',
        'Dedicated Fitness Pavilion',
        'Smart Home Automation'
      ],
      advisor: {
        name: 'Layla Al-Mansoor',
        role: 'Senior Private Client Advisor',
        initials: 'LM',
        email: 'layla.advisory@dara-realestate.example',
        phone: '+971 4 550 8421'
      }
    },
    {
      id: 'prop-108',
      referenceNumber: 'DARA-CM-108',
      title: 'atelier9 Architectural Studio & Gallery',
      type: 'Commercial',
      location: 'Design Foundry Avenue',
      city: 'Creative District',
      price: 1680000,
      area: 480,
      bedrooms: null,
      bathrooms: 3,
      yearBuilt: 2023,
      status: 'Published',
      featured: false,
      createdAt: '2026-11-20',
      mainImage: u('photo-1497366811353-6870744d04b2'),
      gallery: [
        u('photo-1497366811353-6870744d04b2'),
        u('photo-1542319146-24dd435fd6da'),
        u('photo-1497366216548-37526070297c')
      ],
      summary: 'Light-filled double-volume showroom and architectural studio on a prime pedestrian promenade.',
      description: 'Ideal for a flagship design gallery, family office, or luxury consultancy, atelier9 offers 5.2-meter street-front glazing, polished concrete floors, and a quiet mezzanine meeting wing overlooking a planted courtyard.',
      specifications: {
        zoning: 'Mixed-Use Retail / Studio',
        floors: 'Ground + Mezzanine',
        parking: '6 Dedicated Bays',
        ceilingHeight: '5.2m Double Volume',
        frontage: '18m Street Showcase',
        tenure: 'Commercial Freehold'
      },
      amenities: [
        'Double-Height Street Vitrine',
        'Acoustic Glass Meeting Rooms',
        'Private Courtyard Entry',
        'Hospitality Prep Kitchenette',
        'Three-Phase Power Supply',
        'Loading & Archive Storage Room'
      ],
      advisor: {
        name: 'Kareem Nassar',
        role: 'Commercial & Investment Lead',
        initials: 'KN',
        email: 'kareem.advisory@dara-realestate.example',
        phone: '+971 4 550 8425'
      }
    },
    {
      id: 'prop-109',
      referenceNumber: 'DARA-LN-109',
      title: 'Emerald Valley Master Estate Plot',
      type: 'Land',
      location: 'Cedar Highlands Reserve',
      city: 'Highland Valley',
      price: 1120000,
      area: 6800,
      bedrooms: null,
      bathrooms: null,
      yearBuilt: null,
      status: 'Published',
      featured: false,
      createdAt: '2026-11-15',
      mainImage: u('photo-1470770841072-f978cf4d019e'),
      gallery: [
        u('photo-1470770841072-f978cf4d019e'),
        u('photo-1500534623283-312aade485b7'),
        u('photo-1506744038136-46273834b3fb')
      ],
      summary: 'Expansive private valley estate parcel framed by alpine lakes, mature pines, and rolling meadows.',
      description: 'Offering rare scale and tranquility, Emerald Valley Master Estate Plot encompasses 6,800 square meters of gently contoured parkland suitable for a bespoke private compound, equestrian retreat, or boutique hospitality sanctuary.',
      specifications: {
        zoning: 'Private Estate / Eco Retreat',
        frontage: '92m Parkland Boundary',
        topography: 'Gentle Meadow Slope',
        utilities: 'Municipal Mains Connected',
        maxCoverage: '25% Footprint Allowance',
        tenure: 'Freehold Land Title'
      },
      amenities: [
        'Uninterrupted Valley & Lake Vistas',
        'Mature Cypress & Pine Borders',
        'Boundary Survey Markers Installed',
        'Private Driveway Easement',
        'Well & Irrigation Permit Eligible'
      ],
      advisor: {
        name: 'Kareem Nassar',
        role: 'Commercial & Investment Lead',
        initials: 'KN',
        email: 'kareem.advisory@dara-realestate.example',
        phone: '+971 4 550 8425'
      }
    },
    {
      id: 'prop-110',
      referenceNumber: 'DARA-AP-110',
      title: 'Maison Ivory Terrace Apartment',
      type: 'Apartments',
      location: 'Botanical Park Promenade',
      city: 'Parkside District',
      price: 890000,
      area: 168,
      bedrooms: 2,
      bathrooms: 2,
      yearBuilt: 2025,
      status: 'Draft',
      featured: false,
      createdAt: '2026-12-20',
      mainImage: u('photo-1545324418-cc1a3fa10c00'),
      gallery: [
        u('photo-1545324418-cc1a3fa10c00'),
        u('photo-1560448204-e02f11c3d0e2'),
        u('photo-1616594039964-ae9021a400a0')
      ],
      summary: 'Calm park-facing apartment with warm travertine finishes, deep loggia balcony, and concierge access.',
      description: 'Currently prepared in pre-release preview, Maison Ivory Terrace Apartment faces directly onto the Botanical Park canopy. Generous proportions, natural travertine bath surfaces, and quiet garden views create an effortless daily sanctuary.',
      specifications: {
        floorLevel: 'Level 4 Park Aspect',
        terraceArea: '22 m\u00B2 Deep Loggia',
        parking: '1 Underground Bay',
        orientation: 'South-East Morning Sun',
        concierge: 'Daytime Resident Concierge',
        tenure: 'Freehold Ownership'
      },
      amenities: [
        'Direct Botanical Park Vistas',
        'Natural Travertine Bathrooms',
        'Concealed Ducted Climate Control',
        'Private Residents Courtyard',
        'Bicycle & Gear Storage Room'
      ],
      advisor: {
        name: 'Tariq Haddad',
        role: 'Director of Urban Residences',
        initials: 'TH',
        email: 'tariq.advisory@dara-realestate.example',
        phone: '+971 4 550 8422'
      }
    }
  ];
})(window);
