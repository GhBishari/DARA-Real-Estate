/**
 * DARA Real Estate — Centralized Bilingual i18n Engine (English / Arabic)
 * Persists selected language in localStorage and supports instant in-place updates.
 */
(function (global) {
  'use strict';

  var DARA = global.DARA = global.DARA || {};
  var LANG_STORAGE_KEY = 'dara_re_v1_lang';
  var SUPPORTED_LANGS = ['en', 'ar'];

  var dict = {
    en: {
      // Brand & Global Navigation
      'brand.name': 'DARA',
      'brand.sub': 'Real Estate',
      'brand.tagline': 'Find Your Place.',
      'brand.fullName': 'DARA Real Estate',
      'brand.officeSub': 'Private Office',
      'brand.portfolioMgmt': 'Portfolio Management',
      'a11y.skip': 'Skip to main content',
      'a11y.homeLink': 'DARA Real Estate Home',
      'a11y.primaryNav': 'Primary Navigation',
      'a11y.mobileNav': 'Mobile Navigation',
      'a11y.openMenu': 'Open navigation menu',
      'a11y.closeMenu': 'Close navigation menu',
      'a11y.savedLink': 'View saved favorite properties',
      'a11y.langSwitcher': 'Language Switcher',
      'a11y.closeDialog': 'Close dialog',
      'nav.home': 'Home',
      'nav.properties': 'Properties',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.saved': 'Saved',
      'nav.explore': 'Explore',
      'nav.savedFavorites': 'Saved Favorites',
      'nav.privateOfficePortal': 'Private Office Portal',

      // Titles
      'title.home': 'DARA Real Estate — Find Your Place.',
      'title.properties': 'Properties Portfolio — DARA Real Estate',
      'title.details': 'Property Dossier — DARA Real Estate',
      'title.about': 'About DARA — DARA Real Estate',
      'title.contact': 'Contact Advisory — DARA Real Estate',
      'title.adminLogin': 'Private Office Sign In — DARA Real Estate',
      'title.adminDashboard': 'Dashboard Overview — DARA Private Office',
      'title.adminProperties': 'Properties Management — DARA Private Office',
      'title.adminAddProperty': 'Add Property — DARA Private Office',
      'title.adminEditProperty': 'Edit Property — DARA Private Office',
      'title.adminRequests': 'Ownership Requests — DARA Private Office',
      'title.adminCustomers': 'Customers — DARA Private Office',
      'title.adminCategories': 'Categories — DARA Private Office',
      'title.adminMessages': 'Messages — DARA Private Office',
      'title.adminSettings': 'Settings — DARA Private Office',

      // Footer
      'footer.tagline': 'Curating timeless residential estates, architectural apartments, development land, and commercial flagship assets with quiet precision.',
      'footer.navTitle': 'Navigation',
      'footer.aboutLink': 'About DARA',
      'footer.contactLink': 'Contact Advisory',
      'footer.privateOfficeLink': 'Private Office',
      'footer.portfolioTitle': 'Portfolio',
      'footer.catVillas': 'Architectural Villas',
      'footer.catApartments': 'Urban Apartments',
      'footer.catLand': 'Prime Land Parcels',
      'footer.catCommercial': 'Commercial Assets',
      'footer.savedFavorites': 'Saved Favorites',
      'footer.officeTitle': 'Private Office',
      'footer.address': 'Alserkal Pavilion, Suite 14, Architectural District',
      'footer.hours': 'Sunday – Friday, 9:00 AM – 6:30 PM',
      'footer.copyright': '© 2026 DARA Real Estate. All rights reserved. Architectural Sales & Advisory.',
      'footer.localEdition': 'Client-side portfolio edition — saved listings and inquiries remain in your local browser.',

      // Property Types & Statuses
      'type.Villas': 'Villas',
      'type.Apartments': 'Apartments',
      'type.Land': 'Land',
      'type.Commercial': 'Commercial',
      'status.Published': 'Published',
      'status.Draft': 'Draft',
      'status.Active': 'Active',
      'status.Hidden': 'Hidden',
      'status.New': 'New',
      'status.Under Review': 'Under Review',
      'status.Approved': 'Approved',
      'status.Rejected': 'Rejected',
      'status.Unread': 'Unread',
      'status.Read': 'Read',
      'status.VIP Client': 'VIP Client',
      'status.VIP Preview': 'VIP Client',
      'status.Registered': 'Registered',
      'activityCat.Request': 'Request',
      'activityCat.Property': 'Property',
      'activityCat.Category': 'Category',
      'activityCat.Settings': 'Settings',
      'activityCat.System': 'System',

      // Home Page
      'home.heroEyebrow': 'DARA Real Estate · Find Your Place.',
      'home.heroTitle': 'Find a Place That Feels Like Home.',
      'home.heroSubtitle': 'Architectural villas, light-filled urban apartments, coastal land estates, and landmark commercial properties curated for discerning long-term ownership.',
      'home.exploreBtn': 'Explore Properties',
      'home.philosophyBtn': 'Our Architectural Philosophy',
      'home.searchLabel': 'Location or Keyword',
      'home.searchPlaceholder': 'District, residence name, or ref...',
      'home.typeLabel': 'Property Type',
      'home.typeAll': 'All Property Types',
      'home.priceLabel': 'Price Range',
      'home.priceAny': 'Any Valuation',
      'home.price1': 'Up to $1,500,000',
      'home.price2': '$1,500,000 – $3,500,000',
      'home.price3': '$3,500,000+',
      'home.searchBtn': 'Search Portfolio',
      'home.featuredEyebrow': 'Selected Portfolio',
      'home.featuredTitle': 'Featured Residences & Estates',
      'home.featuredLead': 'Handpicked architectural properties representing clarity of proportion, enduring materials, and prime siting.',
      'home.viewAllBtn': 'View All Listings',
      'home.noFeaturedTitle': 'No Featured Residences Available',
      'home.noFeaturedText': 'Publish listings from the Private Office workspace or explore the full catalog.',
      'home.categoriesEyebrow': 'Asset Disciplines',
      'home.categoriesTitle': 'Browse by Property Category',
      'home.categoriesLead': 'Explore residential sanctuaries, architectural apartments, development parcels, and institutional commercial holdings.',
      'home.listingSingular': 'Listing',
      'home.listingPlural': 'Listings',
      'home.exploreCategory': 'Explore {name}',
      'home.aboutEyebrow': 'About DARA Real Estate',
      'home.aboutTitle': 'Stewardship for Architecture Worth Holding.',
      'home.aboutP1': 'Founded around the conviction that real estate is both an emotional sanctuary and a generational asset, DARA pairs private advisory rigor with an editorial eye for architectural integrity.',
      'home.aboutP2': 'From coastal limestone villas to high-performing commercial floors, every property in our portfolio is curated for provenance, natural light, and long-term spatial value.',
      'home.stat1': 'Core Asset Classes',
      'home.stat2': 'Curated Dossiers',
      'home.stat3': 'Private Advisory Focus',
      'home.discoverBtn': 'Discover Our Story',
      'home.whyEyebrow': 'The DARA Standard',
      'home.whyTitle': 'Why Clients Choose DARA',
      'home.whyLead': 'A calm, transparent advisory process crafted around precision documentation and personal stewardship.',
      'home.pillar1Title': 'Architectural Curation',
      'home.pillar1Text': 'Every listing is selected for structural integrity, natural daylighting, and timeless materiality rather than volume metrics.',
      'home.pillar2Title': 'Transparent Dossiers',
      'home.pillar2Text': 'Comprehensive technical specifications, plot dimensions, and zoning clarity accompany every property inquiry.',
      'home.pillar3Title': 'Private Acquisition',
      'home.pillar3Text': 'Dedicated ownership advisors guide private viewings, due diligence timelines, and bespoke asset acquisition paths.',
      'home.pillar4Title': 'Multi-Sector Reach',
      'home.pillar4Text': 'Unified guidance across primary residences, high-yield urban apartments, prime land plots, and commercial headquarters.',
      'home.ctaEyebrow': 'Private Consultation',
      'home.ctaTitle': 'Ready to Find Your Place?',
      'home.ctaText': 'Browse our curated properties portfolio or connect directly with a DARA private client advisor to discuss your residential or investment goals.',
      'home.ctaContact': 'Contact Advisory',

      // Property Card & Favorites
      'card.beds': '{n} Beds',
      'card.baths': '{n} Baths',
      'card.viewDetails': 'View Details',
      'card.saveLabel': 'Save {title} to favorites',
      'card.unsaveLabel': 'Remove {title} from saved properties',
      'card.viewFor': 'View details for {title}',
      'toast.favAdded': 'Saved property to your browser favorites.',
      'toast.favRemoved': 'Removed property from saved favorites.',

      // Properties Catalog Page
      'catalog.eyebrow': 'Curated Portfolio',
      'catalog.title': 'Properties & Architectural Assets',
      'catalog.desc': 'Explore our curated portfolio across private villas, urban apartments, coastal and highland land parcels, and commercial headquarters.',
      'catalog.favNotice': 'Favorites are saved locally in your browser via <code>localStorage</code> for quick comparison.',
      'catalog.searchLabel': 'Search Location or Title',
      'catalog.searchPlaceholder': 'Search title, district, ref...',
      'catalog.typeLabel': 'Property Type',
      'catalog.typeAll': 'All Types',
      'catalog.minPriceLabel': 'Minimum Price (USD)',
      'catalog.minPricePlaceholder': 'e.g. 500000',
      'catalog.maxPriceLabel': 'Maximum Price (USD)',
      'catalog.maxPricePlaceholder': 'e.g. 5000000',
      'catalog.sortLabel': 'Sort Portfolio',
      'catalog.sortNewest': 'Newest Listed',
      'catalog.sortPriceAsc': 'Price: Low to High',
      'catalog.sortPriceDesc': 'Price: High to Low',
      'catalog.resetBtn': 'Reset',
      'catalog.chipAll': 'All Properties',
      'catalog.chipSaved': 'Saved Only',
      'catalog.loading': 'Loading portfolio...',
      'catalog.countText': '{shown} of {total} properties displayed',
      'catalog.countSavedSuffix': ' (Saved Favorites Filter Active)',
      'catalog.emptySavedTitle': 'No Saved Properties Yet',
      'catalog.emptySavedText': 'Tap the heart icon on any residence or asset to save it to your local browser collection.',
      'catalog.emptySearchTitle': 'No Matching Properties Found',
      'catalog.emptySearchText': 'Try broadening your search keywords, changing the property type, or clearing the price limits.',
      'catalog.resetAllBtn': 'Reset All Filters',

      // Property Details Page
      'details.notFoundTitle': 'Property Dossier Not Found',
      'details.notFoundText': 'The requested property reference could not be located in our portfolio.',
      'details.backToCatalog': 'Return to Properties Catalog',
      'details.saveBtn': 'Save Property',
      'details.savedBtn': 'Saved to Favorites',
      'details.overviewEyebrow': 'Architectural Overview',
      'details.narrativeHeading': 'Residence Narrative',
      'details.specsEyebrow': 'Technical Dossier',
      'details.specsHeading': 'Property Specifications',
      'details.amenitiesEyebrow': 'Distinctions',
      'details.amenitiesHeading': 'Features & Amenities',
      'details.valuationEyebrow': 'Asking Valuation',
      'details.refPrefix': 'Reference No.',
      'details.requestBtn': 'Request Ownership',
      'details.contactBtn': 'Contact Agent',
      'details.localNotice': 'Requests and inquiries are validated and saved locally in your browser session without remote server transmission.',
      'details.cloudRequestNotice': 'Ownership requests are validated and submitted to DARA Cloud Firestore. Advisor inquiries remain stored locally in your browser session.',
      'details.relatedEyebrow': 'Curated Alternatives',
      'details.relatedHeading': 'Related Properties',
      'details.viewFullPortfolio': 'View Full Portfolio',
      'details.prevPhoto': 'Previous photograph',
      'details.nextPhoto': 'Next photograph',
      'details.photoAlt': '{title} — photograph {num}',
      'details.thumbLabel': 'View photograph {num}',
      'spec.category': 'Property Category',
      'spec.area': 'Internal / Plot Area',
      'spec.bedrooms': 'Bedrooms',
      'spec.bathrooms': 'Bathrooms',
      'spec.yearBuilt': 'Completion Year',
      'spec.plotArea': 'Total Land Plot',
      'spec.floors': 'Structure / Levels',
      'spec.floorLevel': 'Floor Positioning',
      'spec.terraceArea': 'Outdoor Terrace',
      'spec.parking': 'Parking Allocation',
      'spec.orientation': 'Aspect & Orientation',
      'spec.energyRating': 'Sustainability Standard',
      'spec.tenure': 'Ownership Tenure',
      'spec.concierge': 'Concierge Service',
      'spec.buildingScale': 'Building Scale',
      'spec.zoning': 'Approved Zoning',
      'spec.ceilingHeight': 'Clear Slab Height',
      'spec.connectivity': 'Digital Infrastructure',
      'spec.frontage': 'Frontage Dimension',
      'spec.topography': 'Site Topography',
      'spec.utilities': 'Utility Connections',
      'spec.maxHeight': 'Height Envelope',
      'spec.maxCoverage': 'Site Coverage Limit',

      // Public Modals (Request Ownership & Contact Agent)
      'modal.ownershipTitle': 'Request Ownership — {title}',
      'modal.ownershipNotice': '<strong>Browser-Local Submission:</strong> Ownership requests are validated and saved in your local browser session (accessible under Private Office Requests) without transmission to a remote server.',
      'modal.ownershipCloudNotice': '<strong>Cloud Firestore Submission:</strong> Ownership requests are validated and recorded directly in DARA\'s private Cloud Firestore intake queue.',
      'modal.fullName': 'Full Name',
      'modal.fullNamePh': 'e.g., Nadia Al-Khouri',
      'modal.email': 'Email Address',
      'modal.emailPh': 'name@example.com',
      'modal.phone': 'Telephone',
      'modal.phonePh': '+971 50 000 0000',
      'modal.financing': 'Acquisition Method',
      'modal.finCash': 'Private Cash Acquisition',
      'modal.finBank': 'Private Banking Facility',
      'modal.finFamily': 'Family Office / Investment',
      'modal.finStandard': 'Standard',
      'msg.refContactForm': 'Contact Form',
      'msg.refGeneral': 'General',
      'modal.notes': 'Ownership Notes / Preferred Viewing Date',
      'modal.notesPh': 'Share preferred timeline or documentation requests...',
      'modal.cancel': 'Cancel',
      'modal.submitOwnership': 'Submit Ownership Request',
      'modal.submittingOwnership': 'Submitting Request...',
      'modal.errName': 'Please enter your full name.',
      'modal.errNameMax': 'Full name must not exceed 120 characters.',
      'modal.errEmail': 'Please provide a valid email address.',
      'modal.errPhone': 'Please provide a contact telephone number (at least 6 characters).',
      'modal.errPhoneMax': 'Telephone number must not exceed 30 characters.',
      'modal.errNotesMax': 'Notes must not exceed 2000 characters.',
      'modal.toastOwnershipOk': 'Ownership request {ref} recorded locally.',
      'modal.toastOwnershipCloudOk': 'Ownership request {ref} submitted to DARA Advisory.',
      'modal.errSubmitCloud': 'Unable to save your ownership request to Cloud Firestore right now. Please try again shortly.',
      'modal.errSubmitRejected': 'The ownership request could not be accepted by Cloud Firestore ({code}). Please review your entries and try again.',
      'modal.errSubmitUnavailable': 'Cloud Firestore submission service is currently unavailable. Your request was not saved.',
      'modal.errSubmitTimeout': 'Cloud Firestore did not confirm your submission in time. Your request was not confirmed.',
      'modal.agentEyebrow': 'Private Advisory',
      'modal.agentTitle': 'Contact Advisor — {name}',
      'modal.agentNotice': '<strong>Browser-Local Inquiry:</strong> Inquiries are recorded locally in your browser session (accessible under Private Office Messages) without transmission to an external mail server.',
      'modal.advisorLabel': 'Advisor:',
      'modal.yourName': 'Your Name',
      'modal.yourNamePh': 'Enter your full name',
      'modal.yourEmail': 'Your Email',
      'modal.message': 'Message',
      'modal.agentDefaultMsg': 'I would like to arrange a private viewing and request the architectural dossier for {title} ({ref}).',
      'modal.sendMessage': 'Send Message',
      'modal.errSenderName': 'Please enter your name.',
      'modal.errSenderEmail': 'Please enter a valid email.',
      'modal.errMessageShort': 'Please include a brief inquiry message (at least 10 characters).',
      'modal.toastAgentOk': 'Advisor inquiry recorded locally in your browser.',
      'modal.confirmTitle': 'Confirm Action',
      'modal.confirmEyebrow': 'Confirmation Required',
      'modal.confirmBtn': 'Confirm',

      // About Page
      'about.eyebrow': 'Our Story & Stewardship',
      'about.bannerTitle': 'Architecture Selected for Enduring Ownership.',
      'about.bannerDesc': 'DARA Real Estate is built on quiet conviction: every home, commercial building, and parcel of land deserves thoughtful curation and honest advisory guidance.',
      'about.introEyebrow': 'Company Introduction',
      'about.introTitle': 'Find Your Place with Clarity and Confidence.',
      'about.introP1': 'In Arabic and heritage architectural traditions, <em>Dar</em> signifies home, sanctuary, and hospitality. DARA Real Estate carries that essence forward into contemporary residential and investment brokerage.',
      'about.introP2': 'Rather than listing thousands of undifferentiated properties, our team focuses on discerning architectural assets across four pillars: Private Villas, Urban Apartments, Prime Development Land, and Grade-A Commercial spaces.',
      'about.exploreBtn': 'Explore Portfolio',
      'about.speakBtn': 'Speak With Advisory',
      'about.dirEyebrow': 'Direction',
      'about.vmTitle': 'Vision & Mission',
      'about.visionEyebrow': 'Our Vision',
      'about.visionTitle': 'Redefining Trust in Architectural Real Estate',
      'about.visionText': 'To become the benchmark private real estate platform where discerning buyers, families, and institutional investors discover spaces defined by architectural permanence, clear provenance, and effortless stewardship.',
      'about.missionEyebrow': 'Our Mission',
      'about.missionTitle': 'Elevated Advisory Without Noise',
      'about.missionText': 'To pair calm, editorial digital presentation with structured technical due diligence—guiding clients from initial exploration to property ownership with clarity, discretion, and respect for their time.',
      'about.valuesEyebrow': 'Guiding Principles',
      'about.valuesTitle': 'Core Values',
      'about.val1Title': 'Integrity First',
      'about.val1Text': 'Transparent valuation, accurate floor areas, and direct communication at every stage of property review.',
      'about.val2Title': 'Architectural Merit',
      'about.val2Text': 'We champion daylight, material honesty, and thoughtful siting over fleeting trends.',
      'about.val3Title': 'Client Discretion',
      'about.val3Text': 'Private tours and ownership requests are handled quietly with bespoke individual attention.',
      'about.val4Title': 'Generational Lens',
      'about.val4Text': 'Every acquisition is evaluated for enduring livability and multi-decade capital resilience.',
      'about.clientEyebrow': 'Client Experience',
      'about.whyTitle': 'Why Customers Choose DARA',
      'about.why1': '<strong>Curated Quality:</strong> Only verified, architecturally distinct listings enter our showcase.',
      'about.why2': '<strong>Complete Technical Specifications:</strong> Plot size, zoning, orientation, and utilities presented upfront.',
      'about.why3': '<strong>Streamlined Ownership Pathway:</strong> Direct digital dossier inquiries and structured advisor follow-up.',
      'about.why4': '<strong>Cross-Sector Expertise:</strong> Residential sanctuaries alongside land and commercial investment opportunities.',
      'about.consultBtn': 'Arrange a Consultation',

      // Contact Page
      'contact.eyebrow': 'Private Office',
      'contact.title': 'Connect With DARA Advisory',
      'contact.desc': 'Arrange a private architectural viewing, request a technical dossier, or speak with our residential and commercial investment advisors.',
      'contact.deskEyebrow': 'Advisory Desk',
      'contact.deskDesc': 'Our private office welcomes inquiries by appointment across residential estates, urban penthouses, land holdings, and commercial assets.',
      'contact.addrLabel': 'Office Address',
      'contact.emailLabel': 'Direct Advisory Email',
      'contact.phoneLabel': 'Private Line',
      'contact.hoursLabel': 'Consultation Hours',
      'contact.notice': '<strong>Client-Side Notice:</strong> Inquiries are validated immediately and recorded in your local browser session (accessible under Private Office Messages). An external mail server or remote database is <strong>not connected</strong> in this standalone edition.',
      'contact.phoneOpt': 'Telephone (Optional)',
      'contact.subjectLabel': 'Inquiry Subject',
      'contact.subjectDefault': 'Select inquiry focus...',
      'contact.sub1': 'Private Property Viewing',
      'contact.sub2': 'Ownership & Acquisition Brief',
      'contact.sub3': 'Commercial & Land Investment',
      'contact.sub4': 'General Advisory Consultation',
      'contact.msgLabel': 'Message',
      'contact.msgPh': 'Tell us about the residence, location, or investment profile you are exploring...',
      'contact.sendBtn': 'Send Inquiry',
      'contact.errName': 'Please provide your full name (at least 2 characters).',
      'contact.errEmail': 'Please provide a valid email address.',
      'contact.errPhone': 'Telephone number appears incomplete.',
      'contact.errSubject': 'Please choose or enter an inquiry subject.',
      'contact.errMsg': 'Please enter a message of at least 15 characters.',
      'contact.valSummary': '<strong>Validation Required:</strong> Please review the highlighted fields ({fields}).',
      'contact.successHtml': '<strong>Inquiry Recorded:</strong> Thank you, {name}. Your message passed validation and has been saved locally in your browser session (accessible under Private Office Messages). No remote mail server or external database is connected.',
      'contact.toastOk': 'Inquiry recorded in your local browser session.',
      'contact.fieldName': 'Full Name',
      'contact.fieldEmail': 'Email Address',
      'contact.fieldPhone': 'Telephone',
      'contact.fieldSubject': 'Subject',
      'contact.fieldMessage': 'Message',

      // Admin Shell & Shared
      'admin.groupOverview': 'Overview',
      'admin.groupPortfolio': 'Portfolio',
      'admin.groupClientOps': 'Client Operations',
      'admin.groupWorkspace': 'Workspace',
      'admin.navDashboard': 'Dashboard Overview',
      'admin.navProperties': 'Properties Management',
      'admin.navAddProperty': 'Add Property',
      'admin.navEditProperty': 'Edit Property',
      'admin.navCategories': 'Categories',
      'admin.navRequests': 'Ownership Requests',
      'admin.navCustomers': 'Customers',
      'admin.navMessages': 'Messages',
      'admin.navSettings': 'Settings',
      'admin.viewPublicSite': 'View Public Website',
      'admin.returnSignIn': 'Return to Sign In',
      'admin.workspaceBadge': 'Workspace · {name}',
      'admin.workspaceBadgeTitle': 'Local browser workspace session',
      'admin.addPropBtn': 'Add Property',
      'admin.openMenu': 'Open admin menu',
      'admin.closeSidebar': 'Close sidebar',
      'admin.banner': '<strong>Local Browser Workspace:</strong> Portfolio listings, ownership requests, and preferences are managed in your browser&#39;s local storage. Remote server authentication and external database synchronization are not connected in this standalone edition.',

      // Admin Login
      'login.eyebrow': 'DARA Private Office',
      'login.headline': 'Private Portfolio & Advisory Workspace.',
      'login.desc': 'Manage DARA Real Estate\'s curated listings, ownership dossier requests, client inquiries, and property categories.',
      'login.cardEyebrow': 'Advisory Portal',
      'login.cardTitle': 'Workspace Sign In',
      'login.notice': '<strong>Client-Side Access Notice:</strong> This portal runs locally in your browser without a remote authentication server or active security session. Enter any valid email format and a 4+ character passcode to verify sign-in validation, or continue directly to the workspace.',
      'login.emailLabel': 'Advisor Email',
      'login.passcodeLabel': 'Passcode',
      'login.passcodePh': 'Enter 4 or more characters',
      'login.submitBtn': 'Sign In to Workspace',
      'login.skipBtn': 'Continue Directly to Workspace',
      'login.backPublic': '← Return to Public Website',
      'login.errEmail': 'Please enter a valid email address.',
      'login.errPass': 'Please enter at least 4 characters.',
      'login.errBanner': 'Please complete the highlighted sign-in fields.',

      // Admin Dashboard
      'dash.kpiTotal': 'Total Properties',
      'dash.kpiTotalFoot': 'All listings in portfolio catalog',
      'dash.kpiPublished': 'Published Properties',
      'dash.kpiPublishedFoot': 'Visible on public storefront',
      'dash.kpiPending': 'Pending Ownership Requests',
      'dash.kpiPendingFoot': 'New or Under Review',
      'dash.kpiCustomers': 'Total Customers',
      'dash.kpiCustomersFoot': 'Registered client profiles',
      'dash.recentReqTitle': 'Recent Ownership Requests',
      'dash.manageAllReq': 'Manage All Requests',
      'dash.thCustomer': 'Customer',
      'dash.thReqProp': 'Requested Property',
      'dash.thSubmitted': 'Submitted',
      'dash.thStatus': 'Status',
      'dash.noRequests': 'No ownership requests available.',
      'dash.activityTitle': 'Recent Property Activity',
      'dash.portfolioList': 'Portfolio List',
      'dash.noActivity': 'No recent property activity logged.',

      // Admin Properties Table
      'admProp.title': 'Portfolio Listings',
      'admProp.loading': 'Loading listings...',
      'admProp.count': '{shown} of {total} listings',
      'admProp.searchPh': 'Search title, ref, or district...',
      'admProp.allCats': 'All Categories',
      'admProp.allStatuses': 'All Statuses',
      'admProp.thProperty': 'Property',
      'admProp.thCategory': 'Category',
      'admProp.thValuation': 'Valuation',
      'admProp.thArea': 'Area',
      'admProp.thStatus': 'Status',
      'admProp.thActions': 'Actions',
      'admProp.empty': 'No listings match the current filter criteria.',
      'admProp.viewTitle': 'View Public Details',
      'admProp.editTitle': 'Edit Property',
      'admProp.unpublishTitle': 'Unpublish (Draft)',
      'admProp.publishTitle': 'Publish Listing',
      'admProp.deleteTitle': 'Delete Listing',
      'admProp.toggleStatusHint': 'Toggle Published / Draft status',
      'admProp.toastStatus': 'Listing status updated to {status}.',
      'admProp.delEyebrow': 'Confirm Deletion',
      'admProp.delTitle': 'Remove Property Listing?',
      'admProp.delMsg': 'Remove "{title}" from your local browser portfolio? You can restore default catalog records anytime in Settings.',
      'admProp.delBtn': 'Delete Listing',
      'admProp.toastDeleted': 'Property removed from local portfolio.',

      // Admin Add/Edit Property Form
      'propForm.addTitle': 'Listing Details',
      'propForm.editTitle': 'Update Listing Details',
      'propForm.selectLabel': 'Select Listing to Edit:',
      'propForm.backBtn': 'Back to Properties',
      'propForm.fieldTitle': 'Property Title',
      'propForm.fieldTitlePh': 'e.g., The Travertine Courtyard Villa',
      'propForm.fieldCategory': 'Category',
      'propForm.fieldStatus': 'Publication Status',
      'propForm.fieldLocation': 'District / Location',
      'propForm.fieldLocationPh': 'e.g., Jumeirah Bay Crescent',
      'propForm.fieldCity': 'City / Enclave',
      'propForm.fieldCityPh': 'e.g., Coastal District',
      'propForm.fieldPrice': 'Asking Valuation (USD)',
      'propForm.fieldArea': 'Area (m²)',
      'propForm.fieldBedroomsAdd': 'Bedrooms (leave blank if N/A)',
      'propForm.fieldBathroomsAdd': 'Bathrooms (leave blank if N/A)',
      'propForm.fieldBedroomsEdit': 'Bedrooms (blank if N/A)',
      'propForm.fieldBathroomsEdit': 'Bathrooms (blank if N/A)',
      'propForm.fieldRefAdd': 'Reference Number (auto if blank)',
      'propForm.fieldRefEdit': 'Reference Number',
      'propForm.fieldYear': 'Year Built',
      'propForm.fieldSummary': 'Short Editorial Summary',
      'propForm.fieldSummaryPh': 'One-sentence architectural summary',
      'propForm.fieldDesc': 'Full Architectural Narrative',
      'propForm.fieldDescPh': 'Describe spatial proportions, natural light, materials, and setting...',
      'propForm.fieldAmenities': 'Amenities (comma-separated)',
      'propForm.fieldAmenitiesPh': 'Private Pool, Courtyard Garden, Smart Climate',
      'propForm.featuredCheck': 'Highlight as Featured Property on Home Page',
      'propForm.photoTitle': 'Photography & Save',
      'propForm.photoUrlLabel': 'Main Photograph URL (optional)',
      'propForm.photoUrlLabelEdit': 'Main Photograph URL',
      'propForm.photoHelp': 'If blank or unreachable, DARA automatically applies the matching architectural fallback artwork.',
      'propForm.saveBtn': 'Save Property',
      'propForm.updateBtn': 'Update Property',
      'propForm.errTitle': 'Please enter a property title (at least 3 characters).',
      'propForm.errLocation': 'Please enter the neighborhood or location.',
      'propForm.errPrice': 'Please provide a positive asking valuation.',
      'propForm.errArea': 'Please provide the property area in square meters.',
      'propForm.errDesc': 'Please provide an architectural description (at least 15 characters).',
      'propForm.toastInvalid': 'Please resolve highlighted validation errors.',
      'propForm.toastSaved': 'Added property "{title}" locally.',
      'propForm.toastUpdated': 'Updated property "{title}" locally.',

      // Admin Requests
      'req.panelTitle': 'Client Ownership Requests',
      'req.loading': 'Loading requests...',
      'req.count': '{shown} of {total} requests',
      'req.searchPh': 'Search customer, property, or ref...',
      'req.allStatuses': 'All Statuses',
      'req.thRef': 'Reference',
      'req.thCustomer': 'Customer Name',
      'req.thProperty': 'Requested Property',
      'req.thDate': 'Submission Date',
      'req.thStatus': 'Status',
      'req.thActions': 'Update Status / Dossier',
      'req.empty': 'No ownership requests match the selected filters.',
      'req.inspectTitle': 'Inspect Request Details',
      'req.toastStatus': 'Ownership request {ref} status set to {status}.',
      'req.modalTitle': 'Ownership Request Dossier',
      'req.lblCustomer': 'Customer:',
      'req.lblEmail': 'Email:',
      'req.lblPhone': 'Telephone:',
      'req.lblProp': 'Property:',
      'req.lblMethod': 'Acquisition Method:',
      'req.lblSubmitted': 'Submitted:',
      'req.lblStatus': 'Current Status:',
      'req.lblNotes': 'Client Notes',
      'req.notProvided': 'Not provided',
      'req.noNotes': 'No additional notes provided.',

      // Admin Customers
      'cust.panelTitle': 'Client Advisory Directory',
      'cust.loading': 'Loading directory...',
      'cust.count': '{shown} of {total} client profiles',
      'cust.searchPh': 'Search name, city, or interest...',
      'cust.thClient': 'Client',
      'cust.thRegion': 'Region',
      'cust.thFocus': 'Portfolio Focus',
      'cust.thRequests': 'Requests',
      'cust.thStatus': 'Status',
      'cust.thProfile': 'Profile',
      'cust.empty': 'No client profiles match your search.',
      'cust.viewTitle': 'View Client Profile',
      'cust.modalEyebrow': 'Client Profile',
      'cust.lblRegion': 'Primary Region:',
      'cust.lblInterest': 'Portfolio Interest:',
      'cust.lblReqCount': 'Ownership Requests Logged:',
      'cust.lblSince': 'Member Since:',

      // Admin Categories
      'cat.panelTitle': 'Asset Categories',
      'cat.subtitle': 'Manage architectural categories displayed across the storefront.',
      'cat.addBtn': 'Add Category',
      'cat.thCategory': 'Category',
      'cat.thDescription': 'Description',
      'cat.thListings': 'Listings',
      'cat.thStatus': 'Status',
      'cat.thActions': 'Actions',
      'cat.modalEyebrow': 'Portfolio Taxonomy',
      'cat.modalEditTitle': 'Edit Category — {name}',
      'cat.modalAddTitle': 'Add Property Category',
      'cat.fieldName': 'Category Name',
      'cat.fieldNamePh': 'e.g., Waterfront Estates',
      'cat.fieldDesc': 'Editorial Description',
      'cat.saveChanges': 'Save Changes',
      'cat.createBtn': 'Create Category',
      'cat.errInvalid': 'Please enter a valid category name and description.',
      'cat.toastSaved': 'Category saved locally.',
      'cat.toastStatus': 'Category "{name}" marked {status}.',

      // Admin Messages
      'msg.panelTitle': 'Advisory Inbox',
      'msg.loading': 'Loading messages...',
      'msg.count': '{shown} messages ({unread} unread)',
      'msg.all': 'All Messages',
      'msg.thSender': 'Sender',
      'msg.thSubject': 'Subject',
      'msg.thRef': 'Reference',
      'msg.thReceived': 'Received',
      'msg.thStatus': 'Status',
      'msg.thActions': 'Actions',
      'msg.empty': 'No inquiries match this filter.',
      'msg.readTitle': 'Read Message',
      'msg.toggleTitle': 'Toggle Read / Unread',
      'msg.deleteTitle': 'Delete Message',
      'msg.lblFrom': 'From:',
      'msg.replyNotice': 'Outgoing email replies require a connected mail server and are unavailable in this client-side interface.',
      'msg.delEyebrow': 'Confirm Deletion',
      'msg.delTitle': 'Delete Inquiry Message?',
      'msg.delMsg': 'Remove this inquiry from your local browser inbox?',
      'msg.delBtn': 'Delete Message',
      'msg.toastDeleted': 'Message removed.',

      // Admin Settings
      'set.prefsTitle': 'Brand & Advisory Preferences',
      'set.agencyName': 'Business Name',
      'set.tagline': 'Brand Tagline',
      'set.email': 'Advisory Email',
      'set.phone': 'Advisory Telephone',
      'set.address': 'Office Address',
      'set.currency': 'Display Currency',
      'set.currencyUsd': 'USD ($)',
      'set.saveBtn': 'Save Preferences',
      'set.envTitle': 'Workspace Environment',
      'set.storageMode': '<strong>Storage Mode:</strong> <code>Browser Local Storage</code>',
      'set.envDesc': 'Portfolio listings, client inquiries, and preferences are managed client-side through <code>DARA.services</code> in your browser without a connected remote server or external database.',
      'set.badgeStorage': 'Client-Side Storage: Active',
      'set.badgeValidation': 'Form Validation: Active',
      'set.badgeServer': 'Remote Server: Not Connected',
      'set.resetTitle': 'Restore Default Portfolio Data',
      'set.resetDesc': 'Restore all portfolio listings, ownership requests, categories, and inquiries back to their initial catalog defaults.',
      'set.resetBtn': 'Restore Default Data',
      'set.toastSaved': 'Preferences saved locally in browser storage.',
      'set.confirmEyebrow': 'Catalog Reset',
      'set.confirmTitle': 'Restore Default Portfolio Data?',
      'set.confirmMsg': 'This clears any local browser edits made to properties, ownership requests, categories, messages, and settings, restoring the original portfolio dataset.',
      'set.confirmBtn': 'Restore Defaults',
      'set.toastReset': 'Default portfolio dataset restored.'
    },

    ar: {
      // Brand & Global Navigation
      'brand.name': 'DARA',
      'brand.sub': 'العقارية',
      'brand.tagline': 'اعثر على مكانك.',
      'brand.fullName': 'دارا العقارية',
      'brand.officeSub': 'المكتب الخاص',
      'brand.portfolioMgmt': 'إدارة المحفظة العقارية',
      'a11y.skip': 'تخطَّ إلى المحتوى الرئيسي',
      'a11y.homeLink': 'دارا العقارية — الرئيسية',
      'a11y.primaryNav': 'القائمة الرئيسية',
      'a11y.mobileNav': 'قائمة الجوال',
      'a11y.openMenu': 'فتح قائمة التنقل',
      'a11y.closeMenu': 'إغلاق قائمة التنقل',
      'a11y.savedLink': 'عرض العقارات المحفوظة',
      'a11y.langSwitcher': 'تبديل اللغة',
      'a11y.closeDialog': 'إغلاق النافذة',
      'nav.home': 'الرئيسية',
      'nav.properties': 'العقارات',
      'nav.about': 'عن دارا',
      'nav.contact': 'تواصل معنا',
      'nav.saved': 'المحفوظات',
      'nav.explore': 'استكشف',
      'nav.savedFavorites': 'المفضلة المحفوظة',
      'nav.privateOfficePortal': 'بوابة المكتب الخاص',

      // Titles
      'title.home': 'دارا العقارية — اعثر على مكانك.',
      'title.properties': 'المحفظة العقارية — دارا العقارية',
      'title.details': 'ملف العقار — دارا العقارية',
      'title.about': 'عن دارا — دارا العقارية',
      'title.contact': 'تواصل مع الاستشارات — دارا العقارية',
      'title.adminLogin': 'تسجيل دخول المكتب الخاص — دارا العقارية',
      'title.adminDashboard': 'نظرة عامة — المكتب الخاص لدارا',
      'title.adminProperties': 'إدارة العقارات — المكتب الخاص لدارا',
      'title.adminAddProperty': 'إضافة عقار — المكتب الخاص لدارا',
      'title.adminEditProperty': 'تعديل عقار — المكتب الخاص لدارا',
      'title.adminRequests': 'طلبات التملك — المكتب الخاص لدارا',
      'title.adminCustomers': 'العملاء — المكتب الخاص لدارا',
      'title.adminCategories': 'التصنيفات — المكتب الخاص لدارا',
      'title.adminMessages': 'الرسائل — المكتب الخاص لدارا',
      'title.adminSettings': 'الإعدادات — المكتب الخاص لدارا',

      // Footer
      'footer.tagline': 'ننتقي القصور السكنية الخالدة، والشقق المعمارية، وأراضي التطوير، والأصول التجارية البارزة بدقة وهدوء.',
      'footer.navTitle': 'التصفح',
      'footer.aboutLink': 'عن دارا',
      'footer.contactLink': 'تواصل مع الاستشارات',
      'footer.privateOfficeLink': 'المكتب الخاص',
      'footer.portfolioTitle': 'المحفظة العقارية',
      'footer.catVillas': 'الفلل المعمارية',
      'footer.catApartments': 'الشقق الحضرية',
      'footer.catLand': 'الأراضي المميزة',
      'footer.catCommercial': 'الأصول التجارية',
      'footer.savedFavorites': 'المفضلة المحفوظة',
      'footer.officeTitle': 'المكتب الخاص',
      'footer.address': 'جناح السركال، مكتب 14، الحي المعماري',
      'footer.hours': 'الأحد – الجمعة، 9:00 صباحًا – 6:30 مساءً',
      'footer.copyright': '© 2026 دارا العقارية. جميع الحقوق محفوظة. المبيعات والاستشارات المعمارية.',
      'footer.localEdition': 'نسخة محفظة تعمل محليًا — تبقى القوائم المحفوظة والاستفسارات داخل متصفحك.',

      // Property Types & Statuses
      'type.Villas': 'الفلل',
      'type.Apartments': 'الشقق',
      'type.Land': 'الأراضي',
      'type.Commercial': 'العقارات التجارية',
      'status.Published': 'منشور',
      'status.Draft': 'مسودة',
      'status.Active': 'نشط',
      'status.Hidden': 'مخفي',
      'status.New': 'جديد',
      'status.Under Review': 'قيد المراجعة',
      'status.Approved': 'معتمد',
      'status.Rejected': 'مرفوض',
      'status.Unread': 'غير مقروء',
      'status.Read': 'مقروء',
      'status.VIP Client': 'عميل كبار الشخصيات',
      'status.VIP Preview': 'عميل كبار الشخصيات',
      'status.Registered': 'مسجّل',
      'activityCat.Request': 'طلب',
      'activityCat.Property': 'عقار',
      'activityCat.Category': 'تصنيف',
      'activityCat.Settings': 'إعدادات',
      'activityCat.System': 'النظام',

      // Home Page
      'home.heroEyebrow': 'دارا العقارية · اعثر على مكانك.',
      'home.heroTitle': 'اعثر على المكان الذي تشعر فيه بأنه بيتك.',
      'home.heroSubtitle': 'فلل معمارية، وشقق حضرية غنية بالضوء الطبيعي، وأراضٍ ساحلية، وعقارات تجارية بارزة منتقاة بعناية لاقتناء طويل الأمد.',
      'home.exploreBtn': 'استكشف العقارات',
      'home.philosophyBtn': 'فلسفتنا المعمارية',
      'home.searchLabel': 'الموقع أو كلمة البحث',
      'home.searchPlaceholder': 'الحي، اسم العقار، أو الرقم المرجعي...',
      'home.typeLabel': 'نوع العقار',
      'home.typeAll': 'جميع أنواع العقارات',
      'home.priceLabel': 'نطاق السعر',
      'home.priceAny': 'أي قيمة',
      'home.price1': 'حتى $1,500,000',
      'home.price2': '$1,500,000 – $3,500,000',
      'home.price3': '$3,500,000 فأكثر',
      'home.searchBtn': 'ابحث في المحفظة',
      'home.featuredEyebrow': 'محفظة مختارة',
      'home.featuredTitle': 'عقارات ومساكن مميزة',
      'home.featuredLead': 'عقارات معمارية منتقاة تجسد وضوح النسب، وجودة الخامات المستدامة، والمواقع الاستثنائية.',
      'home.viewAllBtn': 'عرض كافة العقارات',
      'home.noFeaturedTitle': 'لا توجد مساكن مميزة حاليًا',
      'home.noFeaturedText': 'انشر عقارات من مساحة عمل المكتب الخاص أو تصفح المحفظة الكاملة.',
      'home.categoriesEyebrow': 'تصنيفات الأصول',
      'home.categoriesTitle': 'تصفح حسب فئة العقار',
      'home.categoriesLead': 'استكشف الملاذات السكنية، والشقق المعمارية، وأراضي التطوير، والأصول التجارية المؤسسية.',
      'home.listingSingular': 'عقار',
      'home.listingPlural': 'عقارات',
      'home.exploreCategory': 'استكشف {name}',
      'home.aboutEyebrow': 'عن دارا العقارية',
      'home.aboutTitle': 'رعاية لعمارة تستحق الاقتناء.',
      'home.aboutP1': 'تأسست دارا انطلاقًا من قناعة راسخة بأن العقار ملاذ عاطفي وأصل للأجيال في آن واحد، فتجمع بين دقة الاستشارات الخاصة والذائقة المعمارية الرفيعة.',
      'home.aboutP2': 'من الفلل الساحلية المبنية بالحجر الجيري إلى الطوابق التجارية عالية الأداء، يُنتقى كل عقار في محفظتنا لأصالته وضوئه الطبيعي وقيمته المكانية المستدامة.',
      'home.stat1': 'فئات أصول رئيسية',
      'home.stat2': 'ملفات عقارية منتقاة',
      'home.stat3': 'استشارات خاصة مخصصة',
      'home.discoverBtn': 'اكتشف قصتنا',
      'home.whyEyebrow': 'معيار دارا',
      'home.whyTitle': 'لماذا يختار العملاء دارا',
      'home.whyLead': 'منهجية استشارية هادئة وشفافة تقوم على دقة التوثيق والرعاية الشخصية.',
      'home.pillar1Title': 'انتقاء معماري دقيق',
      'home.pillar1Text': 'يُختار كل عقار لسلامته الإنشائية وإضاءته الطبيعية وخاماته الخالدة بعيدًا عن الكمّ التقليدي.',
      'home.pillar2Title': 'ملفات فنية واضحة',
      'home.pillar2Text': 'ترفق المواصفات الفنية الشاملة وأبعاد الأراضي وتصنيفات الاستخدام مع كل استفسار عقاري.',
      'home.pillar3Title': 'اقتناء بخصوصية تامة',
      'home.pillar3Text': 'يرشد مستشارو التملك المخصصون المعاينات الخاصة وجداول الفحص النافي للجهالة ومسارات الاستحواذ.',
      'home.pillar4Title': 'تغطية متعددة القطاعات',
      'home.pillar4Text': 'إرشاد متكامل يشمل المساكن الرئيسية والشقق الحضرية والأراضي المميزة والمقرات التجارية.',
      'home.ctaEyebrow': 'استشارة خاصة',
      'home.ctaTitle': 'هل أنت مستعد للعثور على مكانك؟',
      'home.ctaText': 'تصفح محفظتنا العقارية المنتقاة أو تواصل مباشرة مع مستشار العملاء الخاصين في دارا لمناقشة أهدافك السكنية أو الاستثمارية.',
      'home.ctaContact': 'تواصل مع الاستشارات',

      // Property Card & Favorites
      'card.beds': '{n} غرف',
      'card.baths': '{n} حمامات',
      'card.viewDetails': 'عرض التفاصيل',
      'card.saveLabel': 'حفظ {title} في المفضلة',
      'card.unsaveLabel': 'إزالة {title} من المحفوظات',
      'card.viewFor': 'عرض تفاصيل {title}',
      'toast.favAdded': 'تم حفظ العقار في مفضلة المتصفح.',
      'toast.favRemoved': 'تمت إزالة العقار من المفضلة.',

      // Properties Catalog Page
      'catalog.eyebrow': 'محفظة منتقاة',
      'catalog.title': 'العقارات والأصول المعمارية',
      'catalog.desc': 'استكشف محفظتنا المنتقاة عبر الفلل الخاصة، والشقق الحضرية، وأراضي الساحل والمرتفعات، والمقرات التجارية.',
      'catalog.favNotice': 'تُحفظ العقارات المفضلة محليًا في متصفحك عبر <code>localStorage</code> لتسهيل المقارنة السريعة.',
      'catalog.searchLabel': 'ابحث بالموقع أو العنوان',
      'catalog.searchPlaceholder': 'ابحث بالعنوان، الحي، أو المرجع...',
      'catalog.typeLabel': 'نوع العقار',
      'catalog.typeAll': 'جميع الأنواع',
      'catalog.minPriceLabel': 'الحد الأدنى للسعر (USD)',
      'catalog.minPricePlaceholder': 'مثال: 500000',
      'catalog.maxPriceLabel': 'الحد الأقصى للسعر (USD)',
      'catalog.maxPricePlaceholder': 'مثال: 5000000',
      'catalog.sortLabel': 'ترتيب المحفظة',
      'catalog.sortNewest': 'الأحدث إدراجًا',
      'catalog.sortPriceAsc': 'السعر: من الأقل للأعلى',
      'catalog.sortPriceDesc': 'السعر: من الأعلى للأقل',
      'catalog.resetBtn': 'إعادة ضبط',
      'catalog.chipAll': 'كافة العقارات',
      'catalog.chipSaved': 'المحفوظة فقط',
      'catalog.loading': 'جارٍ تحميل المحفظة...',
      'catalog.countText': 'عرض {shown} من أصل {total} عقار',
      'catalog.countSavedSuffix': ' (تصفية المحفوظات نشطة)',
      'catalog.emptySavedTitle': 'لا توجد عقارات محفوظة بعد',
      'catalog.emptySavedText': 'اضغط على أيقونة القلب في أي عقار أو أصل لحفظه في مجموعتك المحلية بالمتصفح.',
      'catalog.emptySearchTitle': 'لم يتم العثور على عقارات مطابقة',
      'catalog.emptySearchText': 'جرّب توسيع كلمات البحث، أو تغيير نوع العقار، أو مسح حدود السعر.',
      'catalog.resetAllBtn': 'إعادة ضبط كافة الفلاتر',

      // Property Details Page
      'details.notFoundTitle': 'تعذر العثور على ملف العقار',
      'details.notFoundText': 'لم يتم العثور على الرقم المرجعي المطلوب في محفظتنا العقارية.',
      'details.backToCatalog': 'العودة إلى قائمة العقارات',
      'details.saveBtn': 'حفظ العقار',
      'details.savedBtn': 'محفوظ في المفضلة',
      'details.overviewEyebrow': 'نظرة معمارية عامة',
      'details.narrativeHeading': 'وصف العقار',
      'details.specsEyebrow': 'الملف الفني',
      'details.specsHeading': 'مواصفات العقار',
      'details.amenitiesEyebrow': 'المميزات',
      'details.amenitiesHeading': 'المرافق والخصائص',
      'details.valuationEyebrow': 'القيمة المطلوبة',
      'details.refPrefix': 'الرقم المرجعي',
      'details.requestBtn': 'طلب تملك العقار',
      'details.contactBtn': 'التواصل مع المستشار',
      'details.localNotice': 'يتم التحقق من الطلبات والاستفسارات وحفظها محليًا في جلسة المتصفح دون إرسالها إلى خادم خارجي.',
      'details.cloudRequestNotice': 'يتم التحقق من طلبات التملك وإرسالها إلى خدمة Cloud Firestore الخاصة بدارا. وتبقى استفسارات المستشارين محفوظة محليًا في المتصفح.',
      'details.relatedEyebrow': 'خيارات منتقاة',
      'details.relatedHeading': 'عقارات ذات صلة',
      'details.viewFullPortfolio': 'عرض كامل المحفظة',
      'details.prevPhoto': 'الصورة السابقة',
      'details.nextPhoto': 'الصورة التالية',
      'details.photoAlt': '{title} — صورة {num}',
      'details.thumbLabel': 'عرض الصورة {num}',
      'spec.category': 'فئة العقار',
      'spec.area': 'المساحة الداخلية / الأرض',
      'spec.bedrooms': 'غرف النوم',
      'spec.bathrooms': 'دورات المياه',
      'spec.yearBuilt': 'سنة الإنجاز',
      'spec.plotArea': 'إجمالي مساحة الأرض',
      'spec.floors': 'الهيكل / الطوابق',
      'spec.floorLevel': 'موقع الطابق',
      'spec.terraceArea': 'الشرفة الخارجية',
      'spec.parking': 'تخصيص المواقف',
      'spec.orientation': 'الاتجاه والإطلالة',
      'spec.energyRating': 'معيار الاستدامة',
      'spec.tenure': 'نوع الملكية',
      'spec.concierge': 'خدمة الكونسيرج',
      'spec.buildingScale': 'حجم المبنى',
      'spec.zoning': 'التصنيف المعتمد',
      'spec.ceilingHeight': 'ارتفاع السقف الصافي',
      'spec.connectivity': 'البنية الرقمية',
      'spec.frontage': 'أبعاد الواجهة',
      'spec.topography': 'طبوغرافيا الموقع',
      'spec.utilities': 'تمديدات المرافق',
      'spec.maxHeight': 'حدود الارتفاع',
      'spec.maxCoverage': 'نسبة البناء القصوى',

      // Public Modals
      'modal.ownershipTitle': 'طلب تملك — {title}',
      'modal.ownershipNotice': '<strong>إرسال محلي في المتصفح:</strong> يتم التحقق من طلبات التملك وحفظها في جلسة المتصفح المحلية (ويمكن مراجعتها في قسم الطلبات بالمكتب الخاص) دون إرسال إلى خادم بعيد.',
      'modal.ownershipCloudNotice': '<strong>إرسال عبر Cloud Firestore:</strong> يتم التحقق من طلبات التملك وتسجيلها مباشرة في قائمة الطلبات السحابية الخاصة بدارا.',
      'modal.fullName': 'الاسم الكامل',
      'modal.fullNamePh': 'مثال: نادية الخوري',
      'modal.email': 'البريد الإلكتروني',
      'modal.emailPh': 'name@example.com',
      'modal.phone': 'رقم الهاتف',
      'modal.phonePh': '+971 50 000 0000',
      'modal.financing': 'طريقة الاستحواذ',
      'modal.finCash': 'شراء نقدي خاص',
      'modal.finBank': 'تمويل مصرفي خاص',
      'modal.finFamily': 'مكتب عائلي / استثمار',
      'modal.finStandard': 'قياسي',
      'msg.refContactForm': 'نموذج التواصل',
      'msg.refGeneral': 'عام',
      'modal.notes': 'ملاحظات التملك / موعد المعاينة المفضل',
      'modal.notesPh': 'شاركنا الجدول الزمني المفضل أو طلبات المستندات...',
      'modal.cancel': 'إلغاء',
      'modal.submitOwnership': 'إرسال طلب التملك',
      'modal.submittingOwnership': 'جارٍ إرسال الطلب...',
      'modal.errName': 'يرجى إدخال الاسم الكامل.',
      'modal.errNameMax': 'يجب ألا يتجاوز الاسم الكامل 120 حرفًا.',
      'modal.errEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
      'modal.errPhone': 'يرجى إدخال رقم هاتف للتواصل (6 أحرف على الأقل).',
      'modal.errPhoneMax': 'يجب ألا يتجاوز رقم الهاتف 30 حرفًا.',
      'modal.errNotesMax': 'يجب ألا تتجاوز الملاحظات 2000 حرف.',
      'modal.toastOwnershipOk': 'تم تسجيل طلب التملك {ref} محليًا.',
      'modal.toastOwnershipCloudOk': 'تم إرسال طلب التملك {ref} إلى استشارات دارا بنجاح.',
      'modal.errSubmitCloud': 'تعذر حفظ طلب التملك في Cloud Firestore حاليًا. يرجى المحاولة مرة أخرى.',
      'modal.errSubmitRejected': 'لم تقبل خدمة Cloud Firestore طلب التملك ({code}). يرجى مراجعة البيانات والمحاولة مجددًا.',
      'modal.errSubmitUnavailable': 'خدمة Cloud Firestore للإرسال غير متاحة حاليًا. لم يتم حفظ طلبك.',
      'modal.errSubmitTimeout': 'لم تؤكد خدمة Cloud Firestore استلام الطلب في الوقت المتوقع. لم يتم تأكيد حفظ الطلب.',
      'modal.agentEyebrow': 'الاستشارات الخاصة',
      'modal.agentTitle': 'التواصل مع المستشار — {name}',
      'modal.agentNotice': '<strong>استفسار محلي في المتصفح:</strong> تُحفظ الاستفسارات محليًا في جلسة المتصفح (ويمكن الاطلاع عليها في رسائل المكتب الخاص) دون إرسال عبر خادم بريد.',
      'modal.advisorLabel': 'المستشار:',
      'modal.yourName': 'الاسم',
      'modal.yourNamePh': 'أدخل اسمك الكامل',
      'modal.yourEmail': 'البريد الإلكتروني',
      'modal.message': 'الرسالة',
      'modal.agentDefaultMsg': 'أرغب في ترتيب معاينة خاصة وطلب الملف المعماري لعقار {title} ({ref}).',
      'modal.sendMessage': 'إرسال الرسالة',
      'modal.errSenderName': 'يرجى إدخال الاسم.',
      'modal.errSenderEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
      'modal.errMessageShort': 'يرجى كتابة رسالة موجزة لا تقل عن 10 أحرف.',
      'modal.toastAgentOk': 'تم حفظ استفسارك للمستشار محليًا في المتصفح.',
      'modal.confirmTitle': 'تأكيد الإجراء',
      'modal.confirmEyebrow': 'تأكيد مطلوب',
      'modal.confirmBtn': 'تأكيد',

      // About Page
      'about.eyebrow': 'قصتنا ورؤيتنا',
      'about.bannerTitle': 'عمارة مختارة لاقتناء يدوم.',
      'about.bannerDesc': 'تقوم دارا العقارية على قناعة هادئة: كل منزل ومبنى تجاري وقطعة أرض تستحق انتقاءً مدروسًا واستشارة أمينة.',
      'about.introEyebrow': 'نبذة عن الشركة',
      'about.introTitle': 'اعثر على مكانك بوضوح وثقة.',
      'about.introP1': 'في التقاليد المعمارية العربية الأصيلة، تعني كلمة <em>دار</em> البيت والملاذ والضيافة. وتنقل دارا العقارية هذا الجوهر إلى الوساطة السكنية والاستثمارية المعاصرة.',
      'about.introP2': 'بدلًا من عرض آلاف العقارات المتشابهة، يركز فريقنا على الأصول المعمارية المميزة عبر أربعة محاور: الفلل الخاصة، والشقق الحضرية، وأراضي التطوير المميزة، والمساحات التجارية من الفئة الأولى.',
      'about.exploreBtn': 'استكشف المحفظة',
      'about.speakBtn': 'تحدث مع مستشار',
      'about.dirEyebrow': 'التوجّه',
      'about.vmTitle': 'الرؤية والرسالة',
      'about.visionEyebrow': 'رؤيتنا',
      'about.visionTitle': 'إعادة تعريف الثقة في العقار المعماري',
      'about.visionText': 'أن نكون المنصة العقارية الخاصة المرجعية التي يكتشف فيها المشترون والعائلات والمستثمرون المؤسسيون مساحات تتميز بديمومة العمارة ووضوح المرجعية وسلاسة الرعاية.',
      'about.missionEyebrow': 'رسالتنا',
      'about.missionTitle': 'استشارات رفيعة بلا ضجيج',
      'about.missionText': 'الجمع بين العرض الرقمي الهادئ والفحص الفني المنظم لإرشاد العملاء من الاستكشاف الأولي حتى التملك بوضوح وخصوصية واحترام كامل للوقت.',
      'about.valuesEyebrow': 'المبادئ الموجّهة',
      'about.valuesTitle': 'القيم الأساسية',
      'about.val1Title': 'النزاهة أولًا',
      'about.val1Text': 'تقييم شفاف، ومساحات طابقية دقيقة، وتواصل مباشر في كل مرحلة من مراحل مراجعة العقار.',
      'about.val2Title': 'القيمة المعمارية',
      'about.val2Text': 'نحتفي بالضوء الطبيعي وصدق الخامات وحسن التموضع فوق الصيحات العابرة.',
      'about.val3Title': 'خصوصية العميل',
      'about.val3Text': 'تُدار الجولات الخاصة وطلبات التملك بهدوء وعناية شخصية مخصصة.',
      'about.val4Title': 'نظرة ممتدة للأجيال',
      'about.val4Text': 'يُقيّم كل استحواذ لمدى ملاءمته للعيش المستدام ومرونة رأس المال عبر العقود.',
      'about.clientEyebrow': 'تجربة العميل',
      'about.whyTitle': 'لماذا يختار العملاء دارا',
      'about.why1': '<strong>جودة منتقاة:</strong> تدخل محفظتنا العقارات الموثّقة والمتميزة معماريًا فقط.',
      'about.why2': '<strong>مواصفات فنية كاملة:</strong> عرض واضح لمساحة الأرض والتصنيف والاتجاه والمرافق من البداية.',
      'about.why3': '<strong>مسار تملك سلس:</strong> استفسارات ملفات رقمية مباشرة ومتابعة استشارية منظمة.',
      'about.why4': '<strong>خبرة متعددة القطاعات:</strong> ملاذات سكنية إلى جانب فرص الأراضي والاستثمار التجاري.',
      'about.consultBtn': 'احجز استشارة',

      // Contact Page
      'contact.eyebrow': 'المكتب الخاص',
      'contact.title': 'تواصل مع استشارات دارا',
      'contact.desc': 'رتّب معاينة معمارية خاصة، أو اطلب ملفًا فنيًا، أو تحدث مع مستشارينا في العقارات السكنية والتجارية.',
      'contact.deskEyebrow': 'مكتب الاستشارات',
      'contact.deskDesc': 'يرحّب مكتبنا الخاص بالاستفسارات عبر المواعيد المسبقة للقصور السكنية والبنتهاوس والأراضي والأصول التجارية.',
      'contact.addrLabel': 'عنوان المكتب',
      'contact.emailLabel': 'البريد الاستشاري المباشر',
      'contact.phoneLabel': 'الخط الخاص',
      'contact.hoursLabel': 'ساعات الاستشارة',
      'contact.notice': '<strong>تنبيه التشغيل المحلي:</strong> يتم التحقق من الاستفسارات فورًا وحفظها في جلسة المتصفح المحلية (ويمكن الاطلاع عليها ضمن رسائل المكتب الخاص). لا يتصل هذا الإصدار المستقل بخادم بريد خارجي أو قاعدة بيانات عن بُعد.',
      'contact.phoneOpt': 'رقم الهاتف (اختياري)',
      'contact.subjectLabel': 'موضوع الاستفسار',
      'contact.subjectDefault': 'اختر محور الاستفسار...',
      'contact.sub1': 'معاينة عقار خاصة',
      'contact.sub2': 'ملف التملك والاستحواذ',
      'contact.sub3': 'الاستثمار التجاري والأراضي',
      'contact.sub4': 'استشارة عامة',
      'contact.msgLabel': 'الرسالة',
      'contact.msgPh': 'أخبرنا عن المسكن أو الموقع أو الملف الاستثماري الذي تبحث عنه...',
      'contact.sendBtn': 'إرسال الاستفسار',
      'contact.errName': 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
      'contact.errEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
      'contact.errPhone': 'رقم الهاتف يبدو غير مكتمل.',
      'contact.errSubject': 'يرجى اختيار موضوع الاستفسار.',
      'contact.errMsg': 'يرجى كتابة رسالة لا تقل عن 15 حرفًا.',
      'contact.valSummary': '<strong>مطلوب استكمال البيانات:</strong> يرجى مراجعة الحقول المحددة ({fields}).',
      'contact.successHtml': '<strong>تم تسجيل الاستفسار:</strong> شكرًا لك، {name}. تم التحقق من رسالتك وحفظها محليًا في جلسة المتصفح (وتظهر في رسائل المكتب الخاص). لا يوجد خادم بريد أو قاعدة بيانات خارجية متصلة.',
      'contact.toastOk': 'تم تسجيل الاستفسار في جلسة المتصفح المحلية.',
      'contact.fieldName': 'الاسم الكامل',
      'contact.fieldEmail': 'البريد الإلكتروني',
      'contact.fieldPhone': 'رقم الهاتف',
      'contact.fieldSubject': 'الموضوع',
      'contact.fieldMessage': 'الرسالة',

      // Admin Shell & Shared
      'admin.groupOverview': 'نظرة عامة',
      'admin.groupPortfolio': 'المحفظة',
      'admin.groupClientOps': 'عمليات العملاء',
      'admin.groupWorkspace': 'مساحة العمل',
      'admin.navDashboard': 'لوحة التحكم',
      'admin.navProperties': 'إدارة العقارات',
      'admin.navAddProperty': 'إضافة عقار',
      'admin.navEditProperty': 'تعديل عقار',
      'admin.navCategories': 'التصنيفات',
      'admin.navRequests': 'طلبات التملك',
      'admin.navCustomers': 'العملاء',
      'admin.navMessages': 'الرسائل',
      'admin.navSettings': 'الإعدادات',
      'admin.viewPublicSite': 'عرض الموقع العام',
      'admin.returnSignIn': 'العودة لتسجيل الدخول',
      'admin.workspaceBadge': 'المساحة · {name}',
      'admin.workspaceBadgeTitle': 'جلسة مساحة العمل المحلية في المتصفح',
      'admin.addPropBtn': 'إضافة عقار',
      'admin.openMenu': 'فتح قائمة الإدارة',
      'admin.closeSidebar': 'إغلاق القائمة الجانبية',
      'admin.banner': '<strong>مساحة العمل المحلية في المتصفح:</strong> تُدار قوائم العقارات وطلبات التملك والتفضيلات داخل التخزين المحلي لمتصفحك. المصادقة عبر خادم بعيد والمزامنة مع قاعدة بيانات خارجية غير متصلتين في هذه النسخة.',

      // Admin Login
      'login.eyebrow': 'المكتب الخاص لدارا',
      'login.headline': 'مساحة عمل المحفظة والاستشارات الخاصة.',
      'login.desc': 'إدارة قوائم دارا العقارية المنتقاة، وطلبات ملفات التملك، واستفسارات العملاء، وتصنيفات العقارات.',
      'login.cardEyebrow': 'البوابة الاستشارية',
      'login.cardTitle': 'تسجيل الدخول للمكتب',
      'login.notice': '<strong>تنبيه الدخول المحلي:</strong> تعمل هذه البوابة محليًا في متصفحك دون خادم مصادقة بعيد أو جلسة أمان نشطة. أدخل أي بريد إلكتروني صحيح ورمز عبور من 4 أحرف على الأقل لاختبار التحقق، أو انتقل مباشرة لمساحة العمل.',
      'login.emailLabel': 'بريد المستشار',
      'login.passcodeLabel': 'رمز الدخول',
      'login.passcodePh': 'أدخل 4 أحرف على الأقل',
      'login.submitBtn': 'دخول إلى مساحة العمل',
      'login.skipBtn': 'المتابعة مباشرة إلى لوحة التحكم',
      'login.backPublic': 'العودة إلى الموقع العام →',
      'login.errEmail': 'يرجى إدخال بريد إلكتروني صحيح.',
      'login.errPass': 'يرجى إدخال 4 أحرف على الأقل.',
      'login.errBanner': 'يرجى استكمال حقول تسجيل الدخول المحددة.',

      // Admin Dashboard
      'dash.kpiTotal': 'إجمالي العقارات',
      'dash.kpiTotalFoot': 'كافة الإدراجات في المحفظة',
      'dash.kpiPublished': 'العقارات المنشورة',
      'dash.kpiPublishedFoot': 'ظاهرة في واجهة الموقع العام',
      'dash.kpiPending': 'طلبات التملك المعلّقة',
      'dash.kpiPendingFoot': 'جديد أو قيد المراجعة',
      'dash.kpiCustomers': 'إجمالي العملاء',
      'dash.kpiCustomersFoot': 'ملفات العملاء المسجلين',
      'dash.recentReqTitle': 'أحدث طلبات التملك',
      'dash.manageAllReq': 'إدارة كافة الطلبات',
      'dash.thCustomer': 'العميل',
      'dash.thReqProp': 'العقار المطلوب',
      'dash.thSubmitted': 'تاريخ التقديم',
      'dash.thStatus': 'الحالة',
      'dash.noRequests': 'لا توجد طلبات تملك حاليًا.',
      'dash.activityTitle': 'أحدث نشاط العقارات',
      'dash.portfolioList': 'قائمة المحفظة',
      'dash.noActivity': 'لا يوجد نشاط مسجل مؤخرًا.',

      // Admin Properties Table
      'admProp.title': 'قوائم المحفظة العقارية',
      'admProp.loading': 'جارٍ تحميل القوائم...',
      'admProp.count': '{shown} من أصل {total} عقار',
      'admProp.searchPh': 'ابحث بالعنوان، المرجع، أو الحي...',
      'admProp.allCats': 'كافة التصنيفات',
      'admProp.allStatuses': 'كافة الحالات',
      'admProp.thProperty': 'العقار',
      'admProp.thCategory': 'التصنيف',
      'admProp.thValuation': 'القيمة',
      'admProp.thArea': 'المساحة',
      'admProp.thStatus': 'الحالة',
      'admProp.thActions': 'الإجراءات',
      'admProp.empty': 'لا توجد إدراجات مطابقة لمعايير التصفية الحالية.',
      'admProp.viewTitle': 'عرض التفاصيل العامة',
      'admProp.editTitle': 'تعديل العقار',
      'admProp.unpublishTitle': 'إلغاء النشر (مسودة)',
      'admProp.publishTitle': 'نشر العقار',
      'admProp.deleteTitle': 'حذف العقار',
      'admProp.toggleStatusHint': 'تبديل الحالة بين منشور ومسودة',
      'admProp.toastStatus': 'تم تحديث حالة العقار إلى {status}.',
      'admProp.delEyebrow': 'تأكيد الحذف',
      'admProp.delTitle': 'إزالة العقار من القائمة؟',
      'admProp.delMsg': 'هل تريد إزالة "{title}" من محفظتك المحلية في المتصفح؟ يمكنك استعادة البيانات الافتراضية في أي وقت من الإعدادات.',
      'admProp.delBtn': 'حذف العقار',
      'admProp.toastDeleted': 'تمت إزالة العقار من المحفظة المحلية.',

      // Admin Add/Edit Property Form
      'propForm.addTitle': 'تفاصيل العقار',
      'propForm.editTitle': 'تحديث بيانات العقار',
      'propForm.selectLabel': 'اختر العقار للتعديل:',
      'propForm.backBtn': 'العودة إلى العقارات',
      'propForm.fieldTitle': 'عنوان العقار',
      'propForm.fieldTitlePh': 'مثال: فيلا فناء الحجر الجيري',
      'propForm.fieldCategory': 'التصنيف',
      'propForm.fieldStatus': 'حالة النشر',
      'propForm.fieldLocation': 'الحي / الموقع',
      'propForm.fieldLocationPh': 'مثال: هلال خليج جميرا',
      'propForm.fieldCity': 'المدينة / المنطقة',
      'propForm.fieldCityPh': 'مثال: الحي الساحلي',
      'propForm.fieldPrice': 'القيمة المطلوبة (USD)',
      'propForm.fieldArea': 'المساحة (م²)',
      'propForm.fieldBedroomsAdd': 'غرف النوم (اتركه فارغًا إن لم ينطبق)',
      'propForm.fieldBathroomsAdd': 'دورات المياه (اتركه فارغًا إن لم ينطبق)',
      'propForm.fieldBedroomsEdit': 'غرف النوم (فارغ إن لم ينطبق)',
      'propForm.fieldBathroomsEdit': 'دورات المياه (فارغ إن لم ينطبق)',
      'propForm.fieldRefAdd': 'الرقم المرجعي (تلقائي إذا تُرك فارغًا)',
      'propForm.fieldRefEdit': 'الرقم المرجعي',
      'propForm.fieldYear': 'سنة البناء',
      'propForm.fieldSummary': 'ملخص تعريفي موجز',
      'propForm.fieldSummaryPh': 'وصف معماري من جملة واحدة',
      'propForm.fieldDesc': 'الوصف المعماري الكامل',
      'propForm.fieldDescPh': 'صف النسب المكانية والضوء الطبيعي والخامات والموقع...',
      'propForm.fieldAmenities': 'المرافق (مفصولة بفواصل)',
      'propForm.fieldAmenitiesPh': 'مسبح خاص، حديقة فناء، تحكم ذكي بالمناخ',
      'propForm.featuredCheck': 'تمييز كعقار بارز في الصفحة الرئيسية',
      'propForm.photoTitle': 'الصور والحفظ',
      'propForm.photoUrlLabel': 'رابط الصورة الرئيسية (اختياري)',
      'propForm.photoUrlLabelEdit': 'رابط الصورة الرئيسية',
      'propForm.photoHelp': 'إذا تُرك فارغًا أو تعذر تحميله، تطبّق دارا تلقائيًا الرسم المعماري البديل المطابق.',
      'propForm.saveBtn': 'حفظ العقار',
      'propForm.updateBtn': 'تحديث العقار',
      'propForm.errTitle': 'يرجى إدخال عنوان العقار (3 أحرف على الأقل).',
      'propForm.errLocation': 'يرجى إدخال الحي أو الموقع.',
      'propForm.errPrice': 'يرجى إدخال قيمة سعرية صحيحة.',
      'propForm.errArea': 'يرجى إدخال المساحة بالمتر المربع.',
      'propForm.errDesc': 'يرجى إدخال وصف معماري (15 حرفًا على الأقل).',
      'propForm.toastInvalid': 'يرجى تصحيح أخطاء التحقق المحددة.',
      'propForm.toastSaved': 'تمت إضافة العقار "{title}" محليًا.',
      'propForm.toastUpdated': 'تم تحديث العقار "{title}" محليًا.',

      // Admin Requests
      'req.panelTitle': 'طلبات تملك العملاء',
      'req.loading': 'جارٍ تحميل الطلبات...',
      'req.count': '{shown} من أصل {total} طلبات',
      'req.searchPh': 'ابحث باسم العميل، العقار، أو المرجع...',
      'req.allStatuses': 'كافة الحالات',
      'req.thRef': 'المرجع',
      'req.thCustomer': 'اسم العميل',
      'req.thProperty': 'العقار المطلوب',
      'req.thDate': 'تاريخ التقديم',
      'req.thStatus': 'الحالة',
      'req.thActions': 'تحديث الحالة / الملف',
      'req.empty': 'لا توجد طلبات تملك مطابقة للفلاتر المحددة.',
      'req.inspectTitle': 'معاينة تفاصيل الطلب',
      'req.toastStatus': 'تم تحديث حالة طلب التملك {ref} إلى {status}.',
      'req.modalTitle': 'ملف طلب التملك',
      'req.lblCustomer': 'العميل:',
      'req.lblEmail': 'البريد الإلكتروني:',
      'req.lblPhone': 'رقم الهاتف:',
      'req.lblProp': 'العقار:',
      'req.lblMethod': 'طريقة الاستحواذ:',
      'req.lblSubmitted': 'تاريخ التقديم:',
      'req.lblStatus': 'الحالة الحالية:',
      'req.lblNotes': 'ملاحظات العميل',
      'req.notProvided': 'غير متوفر',
      'req.noNotes': 'لم تُرفق ملاحظات إضافية.',

      // Admin Customers
      'cust.panelTitle': 'دليل العملاء الاستشاري',
      'cust.loading': 'جارٍ تحميل الدليل...',
      'cust.count': '{shown} من أصل {total} ملفات عملاء',
      'cust.searchPh': 'ابحث بالاسم، المدينة، أو الاهتمام...',
      'cust.thClient': 'العميل',
      'cust.thRegion': 'المنطقة',
      'cust.thFocus': 'الاهتمام العقاري',
      'cust.thRequests': 'الطلبات',
      'cust.thStatus': 'الحالة',
      'cust.thProfile': 'الملف',
      'cust.empty': 'لا توجد ملفات عملاء مطابقة لبحثك.',
      'cust.viewTitle': 'عرض ملف العميل',
      'cust.modalEyebrow': 'ملف العميل',
      'cust.lblRegion': 'المنطقة الرئيسية:',
      'cust.lblInterest': 'الاهتمام العقاري:',
      'cust.lblReqCount': 'طلبات التملك المسجلة:',
      'cust.lblSince': 'عضو منذ:',

      // Admin Categories
      'cat.panelTitle': 'تصنيفات الأصول',
      'cat.subtitle': 'إدارة الفئات المعمارية المعروضة في الواجهة العامة.',
      'cat.addBtn': 'إضافة تصنيف',
      'cat.thCategory': 'التصنيف',
      'cat.thDescription': 'الوصف',
      'cat.thListings': 'العقارات',
      'cat.thStatus': 'الحالة',
      'cat.thActions': 'الإجراءات',
      'cat.modalEyebrow': 'تصنيف المحفظة',
      'cat.modalEditTitle': 'تعديل التصنيف — {name}',
      'cat.modalAddTitle': 'إضافة تصنيف عقاري',
      'cat.fieldName': 'اسم التصنيف',
      'cat.fieldNamePh': 'مثال: العقارات البحرية',
      'cat.fieldDesc': 'الوصف التحريري',
      'cat.saveChanges': 'حفظ التعديلات',
      'cat.createBtn': 'إنشاء التصنيف',
      'cat.errInvalid': 'يرجى إدخال اسم ووصف صحيحين للتصنيف.',
      'cat.toastSaved': 'تم حفظ التصنيف محليًا.',
      'cat.toastStatus': 'تم ضبط حالة التصنيف "{name}" إلى {status}.',

      // Admin Messages
      'msg.panelTitle': 'صندوق الوارد الاستشاري',
      'msg.loading': 'جارٍ تحميل الرسائل...',
      'msg.count': '{shown} رسائل ({unread} غير مقروءة)',
      'msg.all': 'كافة الرسائل',
      'msg.thSender': 'المرسل',
      'msg.thSubject': 'الموضوع',
      'msg.thRef': 'المرجع',
      'msg.thReceived': 'تاريخ الاستلام',
      'msg.thStatus': 'الحالة',
      'msg.thActions': 'الإجراءات',
      'msg.empty': 'لا توجد استفسارات مطابقة لهذه التصفية.',
      'msg.readTitle': 'قراءة الرسالة',
      'msg.toggleTitle': 'تبديل مقروء / غير مقروء',
      'msg.deleteTitle': 'حذف الرسالة',
      'msg.lblFrom': 'من:',
      'msg.replyNotice': 'يتطلب الرد عبر البريد الإلكتروني خادم بريد متصلًا ولا يتوفر في هذه الواجهة المحلية.',
      'msg.delEyebrow': 'تأكيد الحذف',
      'msg.delTitle': 'حذف رسالة الاستفسار؟',
      'msg.delMsg': 'هل تريد إزالة هذا الاستفسار من صندوق الوارد المحلي في متصفحك؟',
      'msg.delBtn': 'حذف الرسالة',
      'msg.toastDeleted': 'تمت إزالة الرسالة.',

      // Admin Settings
      'set.prefsTitle': 'تفضيلات العلامة والاستشارات',
      'set.agencyName': 'اسم النشاط',
      'set.tagline': 'الشعار اللفظي',
      'set.email': 'البريد الاستشاري',
      'set.phone': 'هاتف الاستشارات',
      'set.address': 'عنوان المكتب',
      'set.currency': 'عملة العرض',
      'set.currencyUsd': 'دولار أمريكي (USD $)',
      'set.saveBtn': 'حفظ التفضيلات',
      'set.envTitle': 'بيئة مساحة العمل',
      'set.storageMode': '<strong>وضع التخزين:</strong> <code>التخزين المحلي للمتصفح</code>',
      'set.envDesc': 'تُدار قوائم العقارات واستفسارات العملاء والتفضيلات محليًا عبر <code>DARA.services</code> في متصفحك دون خادم بعيد أو قاعدة بيانات خارجية متصلة.',
      'set.badgeStorage': 'التخزين المحلي: نشط',
      'set.badgeValidation': 'التحقق من النماذج: نشط',
      'set.badgeServer': 'الخادم البعيد: غير متصل',
      'set.resetTitle': 'استعادة بيانات المحفظة الافتراضية',
      'set.resetDesc': 'استعادة كافة قوائم العقارات وطلبات التملك والتصنيفات والاستفسارات إلى حالتها الافتراضية الأصلية.',
      'set.resetBtn': 'استعادة البيانات الافتراضية',
      'set.toastSaved': 'تم حفظ التفضيلات محليًا في المتصفح.',
      'set.confirmEyebrow': 'إعادة ضبط المحفظة',
      'set.confirmTitle': 'استعادة بيانات المحفظة الافتراضية؟',
      'set.confirmMsg': 'سيؤدي هذا إلى مسح أي تعديلات محلية في المتصفح على العقارات وطلبات التملك والتصنيفات والرسائل والإعدادات، واستعادة مجموعة البيانات الأصلية.',
      'set.confirmBtn': 'استعادة الافتراضات',
      'set.toastReset': 'تمت استعادة بيانات المحفظة الافتراضية.'
    }
  };

  function getStoredLang() {
    try {
      var saved = global.localStorage.getItem(LANG_STORAGE_KEY);
      return SUPPORTED_LANGS.indexOf(saved) !== -1 ? saved : 'en';
    } catch (err) {
      return 'en';
    }
  }

  function applyDocumentDirection(lang) {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  function interpolate(template, params) {
    if (!params) return template;
    return String(template).replace(/\{(\w+)\}/g, function (_, k) {
      return params[k] !== undefined && params[k] !== null ? String(params[k]) : '';
    });
  }

  var currentLang = getStoredLang();
  applyDocumentDirection(currentLang);

  DARA.i18n = {
    getLang: function () {
      return currentLang;
    },

    isRTL: function () {
      return currentLang === 'ar';
    },

    setLang: function (nextLang) {
      if (SUPPORTED_LANGS.indexOf(nextLang) === -1 || nextLang === currentLang) return;
      currentLang = nextLang;
      try {
        global.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch (err) {
        // Ignore storage restriction
      }
      applyDocumentDirection(nextLang);
      this.applyPageTranslations();
      global.dispatchEvent(new CustomEvent('dara:lang-changed', {
        detail: { lang: nextLang, dir: nextLang === 'ar' ? 'rtl' : 'ltr' }
      }));
    },

    t: function (key, params) {
      var pack = dict[currentLang] || dict.en;
      var value = pack[key];
      if (value === undefined) {
        value = dict.en[key];
      }
      if (value === undefined) {
        return key;
      }
      return interpolate(value, params);
    },

    translateType: function (type) {
      return this.t('type.' + type) === ('type.' + type) ? type : this.t('type.' + type);
    },

    translateStatus: function (status) {
      var key = 'status.' + status;
      var val = this.t(key);
      return val === key ? status : val;
    },

    translateActivityCategory: function (cat) {
      var key = 'activityCat.' + cat;
      var val = this.t(key);
      return val === key ? cat : val;
    },

    localizeProperty: function (prop) {
      if (!prop || currentLang !== 'ar' || !DARA.arData || !DARA.arData.properties) {
        return prop;
      }
      var ar = DARA.arData.properties[prop.id];
      if (!ar) return prop;

      // Only override fields if the property still retains its original seed title or hasn't been custom-edited
      var seedProp = (DARA.demoProperties || []).find(function (s) { return s.id === prop.id; });
      var titleUnmodified = !seedProp || prop.title === seedProp.title;

      return Object.assign({}, prop, {
        title: titleUnmodified ? ar.title : prop.title,
        location: (!seedProp || prop.location === seedProp.location) ? ar.location : prop.location,
        city: (!seedProp || prop.city === seedProp.city) ? ar.city : prop.city,
        summary: (!seedProp || prop.summary === seedProp.summary) ? ar.summary : prop.summary,
        description: (!seedProp || prop.description === seedProp.description) ? ar.description : prop.description,
        specifications: ar.specifications ? Object.assign({}, prop.specifications, ar.specifications) : prop.specifications,
        amenities: (!seedProp || JSON.stringify(prop.amenities) === JSON.stringify(seedProp.amenities)) ? ar.amenities : prop.amenities,
        advisor: ar.advisor ? Object.assign({}, prop.advisor, ar.advisor) : prop.advisor
      });
    },

    localizeCategory: function (cat) {
      if (!cat || currentLang !== 'ar' || !DARA.arData || !DARA.arData.categories) return cat;
      var ar = DARA.arData.categories[cat.id];
      if (!ar) return cat;
      return Object.assign({}, cat, {
        name: ar.name || cat.name,
        description: ar.description || cat.description,
        rawName: cat.name
      });
    },

    localizeRequest: function (req) {
      if (!req || currentLang !== 'ar') return req;
      var ar = (DARA.arData && DARA.arData.requests) ? DARA.arData.requests[req.id] : null;
      var arProp = (DARA.arData && DARA.arData.properties) ? DARA.arData.properties[req.propertyId] : null;
      var finMap = {
        'Private Cash Acquisition': this.t('modal.finCash'),
        'Private Banking Facility': this.t('modal.finBank'),
        'Family Office / Investment': this.t('modal.finFamily'),
        'Standard': this.t('modal.finStandard')
      };
      return Object.assign({}, req, {
        customerName: ar ? ar.customerName : req.customerName,
        propertyTitle: (ar && ar.propertyTitle) || (arProp && arProp.title) || req.propertyTitle,
        financingType: (ar && ar.financingType) || finMap[req.financingType] || req.financingType,
        notes: ar ? ar.notes : req.notes
      });
    },

    localizeCustomer: function (cust) {
      if (!cust || currentLang !== 'ar' || !DARA.arData || !DARA.arData.customers) return cust;
      var ar = DARA.arData.customers[cust.id];
      if (!ar) return cust;
      return Object.assign({}, cust, ar);
    },

    localizeMessage: function (msg) {
      if (!msg || currentLang !== 'ar') return msg;
      var ar = (DARA.arData && DARA.arData.messages) ? DARA.arData.messages[msg.id] : null;
      if (ar) return Object.assign({}, msg, ar);
      var subMap = {
        'Private Property Viewing': this.t('contact.sub1'),
        'Ownership & Acquisition Brief': this.t('contact.sub2'),
        'Commercial & Land Investment': this.t('contact.sub3'),
        'General Advisory Consultation': this.t('contact.sub4')
      };
      var refMap = {
        'Contact Form': this.t('msg.refContactForm'),
        'General': this.t('msg.refGeneral')
      };
      return Object.assign({}, msg, {
        subject: subMap[msg.subject] || msg.subject,
        propertyRef: refMap[msg.propertyRef] || msg.propertyRef
      });
    },

    localizeActivity: function (act) {
      if (!act || currentLang !== 'ar' || !DARA.arData || !DARA.arData.activities) return act;
      var ar = DARA.arData.activities[act.id];
      if (!ar) return Object.assign({}, act, { category: this.translateActivityCategory(act.category) });
      return Object.assign({}, act, ar);
    },

    applyPageTranslations: function (root) {
      var scope = root || document;
      var self = this;

      scope.querySelectorAll('[data-i18n]').forEach(function (el) {
        el.textContent = self.t(el.getAttribute('data-i18n'));
      });
      scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
        el.innerHTML = self.t(el.getAttribute('data-i18n-html'));
      });
      scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        el.setAttribute('placeholder', self.t(el.getAttribute('data-i18n-placeholder')));
      });
      scope.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        el.setAttribute('aria-label', self.t(el.getAttribute('data-i18n-aria')));
      });
      scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
        el.setAttribute('title', self.t(el.getAttribute('data-i18n-title')));
      });

      var titleKey = document.body && document.body.getAttribute('data-title-key');
      if (titleKey) {
        document.title = self.t(titleKey);
      }

      document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
        var btnLang = btn.getAttribute('data-lang-btn');
        var active = btnLang === currentLang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    },

    renderSwitcherHtml: function (compact) {
      var enActive = currentLang === 'en';
      var arActive = currentLang === 'ar';
      return (
        '<div class="lang-switcher' + (compact ? ' lang-switcher--compact' : '') + '" role="group" aria-label="' + DARA.escapeHtml(this.t('a11y.langSwitcher')) + '">' +
          '<button type="button" class="lang-switcher__btn' + (enActive ? ' is-active' : '') + '" data-lang-btn="en" aria-pressed="' + (enActive ? 'true' : 'false') + '" lang="en">EN</button>' +
          '<span class="lang-switcher__sep" aria-hidden="true">|</span>' +
          '<button type="button" class="lang-switcher__btn' + (arActive ? ' is-active' : '') + '" data-lang-btn="ar" aria-pressed="' + (arActive ? 'true' : 'false') + '" lang="ar">AR</button>' +
        '</div>'
      );
    }
  };

  // Delegate clicks for any EN | AR switcher anywhere in the DOM
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lang-btn]');
    if (!btn) return;
    DARA.i18n.setLang(btn.getAttribute('data-lang-btn'));
  });

  // Apply static attribute translations once DOM is ready
  document.addEventListener('DOMContentLoaded', function () {
    applyDocumentDirection(currentLang);
    DARA.i18n.applyPageTranslations(document);
  });
})(window);
