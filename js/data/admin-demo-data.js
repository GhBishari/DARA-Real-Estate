/**
 * DARA Real Estate — Private Office Initial Portfolio & Client Records
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};

  DARA.demoCategories = [
    {
      id: 'cat-villas',
      name: 'Villas',
      slug: 'villas',
      description: 'Private architectural residences with courtyards, pools, and expansive land plots.',
      status: 'Active',
      coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=75'
    },
    {
      id: 'cat-apartments',
      name: 'Apartments',
      slug: 'apartments',
      description: 'Curated urban penthouses, corner lofts, and park-facing luxury residences.',
      status: 'Active',
      coverImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=75'
    },
    {
      id: 'cat-land',
      name: 'Land',
      slug: 'land',
      description: 'Prime coastal headlands and highland estate parcels prepared for bespoke builds.',
      status: 'Active',
      coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=75'
    },
    {
      id: 'cat-commercial',
      name: 'Commercial',
      slug: 'commercial',
      description: 'Grade-A headquarters suites, architectural galleries, and flagship retail assets.',
      status: 'Active',
      coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=75'
    }
  ];

  DARA.demoRequests = [
    {
      id: 'req-401',
      reference: 'REQ-2026-401',
      customerName: 'Nadia Al-Khouri',
      customerEmail: 'nadia.khouri@client-portfolio.example',
      customerPhone: '+971 50 000 1124',
      propertyId: 'prop-101',
      propertyTitle: 'The Limestone Pavilion Villa',
      submittedAt: '2026-12-23',
      financingType: 'Private Cash Acquisition',
      status: 'New',
      notes: 'Interested in private viewing next Tuesday and reviewing full architectural plans.'
    },
    {
      id: 'req-402',
      reference: 'REQ-2026-402',
      customerName: 'Julian Mercer',
      customerEmail: 'j.mercer@client-portfolio.example',
      customerPhone: '+44 7700 900412',
      propertyId: 'prop-102',
      propertyTitle: 'Atelier Sky Penthouse',
      submittedAt: '2026-12-21',
      financingType: 'Private Banking Facility',
      status: 'Under Review',
      notes: 'Requesting HOA service fee schedule and terrace structural load brief.'
    },
    {
      id: 'req-403',
      reference: 'REQ-2026-403',
      customerName: 'Elena Rostova',
      customerEmail: 'elena.r@client-portfolio.example',
      customerPhone: '+41 44 000 3210',
      propertyId: 'prop-103',
      propertyTitle: 'Casa Solis Courtyard Estate',
      submittedAt: '2026-12-18',
      financingType: 'Family Office Acquisition',
      status: 'Approved',
      notes: 'Ownership dossier approved for executive advisory review.'
    },
    {
      id: 'req-404',
      reference: 'REQ-2026-404',
      customerName: 'Omar Al-Farsi',
      customerEmail: 'omar.farsi@client-portfolio.example',
      customerPhone: '+971 52 000 7781',
      propertyId: 'prop-104',
      propertyTitle: 'Aurelia Flagship Commercial Tower',
      submittedAt: '2026-12-14',
      financingType: 'Corporate Asset Purchase',
      status: 'New',
      notes: 'Seeking multi-floor occupancy timeline and parking ratio confirmation.'
    },
    {
      id: 'req-405',
      reference: 'REQ-2026-405',
      customerName: 'Clara Lindqvist',
      customerEmail: 'clara.l@client-portfolio.example',
      customerPhone: '+46 70 000 9821',
      propertyId: 'prop-105',
      propertyTitle: 'Horizon Point Coastal Parcel',
      submittedAt: '2026-12-10',
      financingType: 'Direct Purchase',
      status: 'Rejected',
      notes: 'Alternative development zoning sought outside coastal covenant guidelines.'
    }
  ];

  DARA.demoCustomers = [
    {
      id: 'cust-01',
      name: 'Nadia Al-Khouri',
      email: 'nadia.khouri@client-portfolio.example',
      phone: '+971 50 000 1124',
      city: 'Coastal District',
      interest: 'Coastal Villas',
      requestsCount: 2,
      joinedAt: '2026-10-12',
      status: 'Active'
    },
    {
      id: 'cust-02',
      name: 'Julian Mercer',
      email: 'j.mercer@client-portfolio.example',
      phone: '+44 7700 900412',
      city: 'London / Cultural Quarter',
      interest: 'Penthouses & Lofts',
      requestsCount: 1,
      joinedAt: '2026-11-04',
      status: 'Active'
    },
    {
      id: 'cust-03',
      name: 'Elena Rostova',
      email: 'elena.r@client-portfolio.example',
      phone: '+41 44 000 3210',
      city: 'Zurich / Garden Enclave',
      interest: 'Private Courtyard Estates',
      requestsCount: 3,
      joinedAt: '2026-09-19',
      status: 'VIP Client'
    },
    {
      id: 'cust-04',
      name: 'Omar Al-Farsi',
      email: 'omar.farsi@client-portfolio.example',
      phone: '+971 52 000 7781',
      city: 'Central Business District',
      interest: 'Commercial Assets',
      requestsCount: 1,
      joinedAt: '2026-11-28',
      status: 'Active'
    },
    {
      id: 'cust-05',
      name: 'Clara Lindqvist',
      email: 'clara.l@client-portfolio.example',
      phone: '+46 70 000 9821',
      city: 'Stockholm / Northern Coast',
      interest: 'Architectural Land Plots',
      requestsCount: 1,
      joinedAt: '2026-12-02',
      status: 'Active'
    },
    {
      id: 'cust-06',
      name: 'Samir Haddad',
      email: 'samir.h@client-portfolio.example',
      phone: '+971 55 000 4490',
      city: 'Arts District',
      interest: 'Galleries & Apartments',
      requestsCount: 0,
      joinedAt: '2026-12-16',
      status: 'Registered'
    }
  ];

  DARA.demoMessages = [
    {
      id: 'msg-301',
      senderName: 'Henrik Solberg',
      senderEmail: 'h.solberg@client-portfolio.example',
      subject: 'Private Architectural Tour Inquiry — Villas',
      propertyRef: 'DARA-VL-101',
      receivedAt: '2026-12-24',
      status: 'Unread',
      message: 'Hello DARA Advisory Team, I will be visiting next month and would appreciate arranging a private morning tour of The Limestone Pavilion Villa.'
    },
    {
      id: 'msg-302',
      senderName: 'Mariam Al-Suwaidi',
      senderEmail: 'mariam.s@client-portfolio.example',
      subject: 'Commercial Portfolio Investment Brief',
      propertyRef: 'DARA-CM-104',
      receivedAt: '2026-12-22',
      status: 'Unread',
      message: 'Could you share the architectural floorplate PDF and tenant zoning specifications for Aurelia Flagship Commercial Tower?'
    },
    {
      id: 'msg-303',
      senderName: 'David Chen',
      senderEmail: 'd.chen@client-portfolio.example',
      subject: 'Coastal Plot Topography & Covenants',
      propertyRef: 'DARA-LN-105',
      receivedAt: '2026-12-19',
      status: 'Read',
      message: 'We are reviewing coastal development plots for a custom residence. Is the setback covenant available in the advisory dossier?'
    }
  ];

  DARA.demoActivities = [
    {
      id: 'act-1',
      title: 'Ownership request REQ-2026-401 submitted for The Limestone Pavilion Villa',
      category: 'Request',
      timestamp: '2026-12-23 · 14:20'
    },
    {
      id: 'act-2',
      title: 'Maison Ivory Terrace Apartment (DARA-AP-110) saved as Draft',
      category: 'Property',
      timestamp: '2026-12-20 · 11:05'
    },
    {
      id: 'act-3',
      title: 'The Limestone Pavilion Villa (DARA-VL-101) marked as Featured Listing',
      category: 'Property',
      timestamp: '2026-12-18 · 16:45'
    },
    {
      id: 'act-4',
      title: 'Ownership request REQ-2026-403 updated to Approved',
      category: 'Request',
      timestamp: '2026-12-18 · 09:30'
    },
    {
      id: 'act-5',
      title: 'Atelier Sky Penthouse gallery photographs updated',
      category: 'Property',
      timestamp: '2026-12-15 · 15:10'
    }
  ];

  DARA.demoSettings = {
    agencyName: 'DARA Real Estate',
    tagline: 'Find Your Place.',
    advisoryEmail: 'advisory@dara-realestate.example',
    advisoryPhone: '+971 4 550 8420',
    officeLocation: 'Alserkal Pavilion, Suite 14, Architectural District',
    defaultCurrency: 'USD',
    areaUnit: 'm²',
    showDraftsInAdmin: true,
    enableBrowserDemoPersistence: true
  };
})(window);
