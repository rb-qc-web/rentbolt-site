// English — the source of truth. Every key must exist here; the other
// languages fall back to this text for anything they are missing.
//
// Entries that need a number or a name are functions.
const dict = {
  meta: {
    tagline: "Find your next home",
    description:
      "Apartments for rent across Montreal, Toronto, Ottawa, Mississauga, London and Kitchener-Waterloo. Browse live availability and book a visit — no cost to renters.",
  },

  nav: {
    properties: "Properties",
    how: "How it works",
    partners: "Property Partners",
    contact: "Contact",
    saved: "Saved",
    findAPlace: "Find a Place",
    menu: "Menu",
  },

  footer: {
    blurb:
      "Apartments, rooms and homes for rent. RentBolt connects renters from around the world with prime properties in core urban cities.",
    renters: "Renters",
    browse: "Browse apartments",
    cities: "Cities",
    owners: "Property Owners",
    services: "Our services",
    discovery: "Discovery call",
    why: "Why RentBolt",
    touch: "Get in touch",
    rights: "All rights reserved",
  },

  common: {
    save: "Save this building",
    unsave: "Remove from saved",
  },

  // City names as shown to people. Keys are the data values from Monday.
  cities: {
    all: "All cities",
    Montreal: "Montréal",
    Ottawa: "Ottawa",
    Toronto: "Toronto",
    Mississauga: "Mississauga",
    Ajax: "Ajax",
    London: "London, ON",
    "Kitchener-Waterloo": "Kitchener–Waterloo",
  },

  units: {
    studio: "Studio",
    bedLong: (n) => `${n} Bed`,
    bedShort: (n) => `${n}BR`,
    furnished: "Furnished",
    perMonth: "/mo",
    from: "From",
    contactForPricing: "Contact us for pricing",
  },

  // Badges derived in lib/monday.js. Keys are the English values it emits.
  tags: {
    "Available now": "Available now",
    "Special offer": "Special offer",
    Featured: "Featured",
  },

  home: {
    badge: "9,000+ apartments across Canada",
    h1a: "Find a place &",
    h1b: "call it yours.",
    heroDesc:
      "Thousands of apartments, rooms and homes for rent. Find what you're looking for, with real human experts guiding you every step.",
    cityLabel: "City",
    startSearch: "Start search",
    notSure: "Not sure where yet?",
    tellUs: "Tell us what you're looking for →",
    figures: {
      listingsNum: "9,000+",
      listings: "Active listings",
      cities: "Major cities",
      advisors: "Leasing advisors",
      reviews: "Google reviews",
    },
    trust: [
      "Real local leasing advisors",
      "Professionally vetted listings",
      "From inquiry to moving day",
    ],
    howTag: "🏡 The RentBolt Way",
    howH2a: "A better way to",
    howH2b: "rent.",
    learnMore: "Learn more",
    close: "Close",
    steps: [
      {
        title: "Find your fit",
        desc: "Search by city through thousands of partner apartments for what matters most to you.",
        detail:
          "Unlike a traditional listing platform, RentBolt visits and onboards every property in person. Every listing is vetted and verified before you see it.",
      },
      {
        title: "Visit",
        desc: "Get a tour from a real local expert who knows the market.",
        detail:
          "Local rental experts join RentBolt to help you find your next place to call home. We personally vet, onboard and certify each advisor, so you have someone you can count on from start to finish.",
      },
      {
        title: "Apply",
        desc: "Apply in minutes from anywhere. Quick background check, fast decision.",
        detail:
          "Online applications, done better. Before submitting your file, we help you understand your chances of approval and strengthen your application for the property you want.",
      },
      {
        title: "Move in",
        desc: "Sign your lease, get your keys, settle into your new home.",
        detail:
          "You’re all set! Your property manager takes it from here, but we’re still here if there’s anything we can help you with.",
      },
    ],
    propsTag: "🔥 Latest Properties",
    propsH2a: "Latest gems",
    propsH2b: "for rent.",
    propsSub: "Places that you can visit in the next 24 hours.",
    loading: "Loading buildings...",
    viewAll: (n) => `View all ${n}+ properties →`,
    citiesTag: "🇨🇦 Pick your market",
    citiesH2a: "Browse by",
    citiesH2b: "city.",
    citiesSub: "Thousands of verified listings across major Canadian markets.",
    apartments: (n) => `${n} apartment${n === 1 ? "" : "s"}`,
    ownersTag: "⚡ For property owners",
    ownersH2a: "Vacancies to fill?",
    ownersH2b: "Lease them",
    ownersH2c: "faster.",
    ownersP:
      "We partner with hundreds of quality property owners, managers, and developers like you to maximize occupancy and fill vacancies faster, and better. No upfront fees. We only get paid when you win.",
    ownersCta: "Discover the Bolt Way →",
    statUnits: "Units under mandate",
    statUnitsNum: "40,000+",
    statDaysNum: "11 Days",
    statDays: "To find the first tenant on average",
    statFeesNum: "0$",
    statFees: "Upfront fees",
  },

  search: {
    metaTitle: "Find an Apartment — RentBolt",
    metaDesc:
      "Browse all apartments and rental buildings on a live map across Montreal, Toronto, Mississauga, Ajax, Ottawa, London and Kitchener-Waterloo.",
    cityAria: "Filter by city",
    hoodAria: "Filter by neighbourhood",
    allHoods: "All neighbourhoods",
    beds: { any: "Any", studio: "Studio", n: (n) => `${n} BR`, threePlus: "3+ BR" },
    filters: "Filters",
    placeholder: "Search by name, area or address...",
    reset: "Reset",
    budget: "Budget",
    min: "Min",
    max: "Max",
    minAria: "Minimum monthly budget",
    maxAria: "Maximum monthly budget",
    clear: "Clear",
    inclusions: "Inclusions",
    amenities: "Amenities",
    parking: "Parking",
    petFriendly: "Pet friendly",
    noExtra: "No extra filters available for this city yet.",
    hintBefore: "Save the places you like with the",
    hintAfter: "icon — we'll help you with your shortlist.",
    emptyTitle: "No buildings match these filters",
    emptyText: "Try removing some filters or selecting a different city.",
    clearAll: "Clear all filters",
    mixedUnits: "Mixed unit types",
    // m is the formatted rent; label is a bedroom label when a bed filter is on
    priceFrom: (m, label) => `${label ? `${label} from` : "from"} ${m}/mo`,
    ctaTitle: "Didn't find what you were looking for?",
    ctaText:
      "We have more options than we list publicly. Tell us what you need and a RentBolt agent will find it for you.",
    ctaBtn: "Tell us what you're looking for →",
    loadingMap: "Loading map...",
    viewBuilding: "View building →",
    map: "Map",
    list: "List",
  },

  // Server and network errors. Keys are the exact English sentences the API
  // and lib/submitLead.js produce, so nothing has to change on the server.
  errors: {
    generic: "We couldn't submit your request right now. Please try again in a moment.",
    "We couldn't submit your request right now. Please try again in a moment.":
      "We couldn't submit your request right now. Please try again in a moment.",
    "Network error — please check your connection and try again.":
      "Network error — please check your connection and try again.",
    "Invalid request.": "Invalid request.",
    "Invalid request": "Invalid request.",
    "Please enter your name.": "Please enter your name.",
    "Please enter a valid email address.": "Please enter a valid email address.",
    "Please choose a city.": "Please choose a city.",
    "Your list is empty.": "Your list is empty.",
    "We couldn't submit your request right now. Please email rent@rentbolt.ca and we'll pick it up.":
      "We couldn't submit your request right now. Please email rent@rentbolt.ca and we'll pick it up.",
    "We couldn't send your list right now. Please email rent@rentbolt.ca and we'll pick it up.":
      "We couldn't send your list right now. Please email rent@rentbolt.ca and we'll pick it up.",
    "We couldn't send your list right now. Please try again in a moment.":
      "We couldn't send your list right now. Please try again in a moment.",
    "Too many requests. Please wait a moment and try again.":
      "Too many requests. Please wait a moment and try again.",
    nameEmail: "Please provide your name and email.",
  },

  // Bits every form shares.
  form: {
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    optional: "optional",
    namePh: "John Smith",
    emailPh: "you@example.com",
    phonePh: "(555) 123-4567",
    sending: "Sending...",
  },

  listing: {
    metaTitle: (street, city) => `${street}, ${city} — Apartments for Rent`,
    metaDesc: (beds, street, city) =>
      `${beds} apartments available near ${street} in ${city}. Book a visit with RentBolt.`.trim(),
    ogDesc: (price, city) => `Apartments starting at ${price}/mo in ${city}.`,
    close: "Close",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photoN: (n) => `photo ${n}`,
    viewPhoto: (n) => `View photo ${n}`,
    back: "← Back to search",
    furnishedAvail: "Furnished available",
    from: "From",
    bookVisit: "Book a visit",
    neighbourhood: "Neighbourhood",
    status: "Status",
    nowLeasing: "Now leasing",
    available: "Available",
    verifiedTitle: "RentBolt Verified",
    verifiedText: "Our agents have personally visited this building and can arrange a tour.",
    pricing: "💰 Pricing",
    perMonthLong: "/ month",
    someUnits: "Some unit types available — contact us for pricing",
    about: "📋 About this building",
    amenities: "🏢 Amenities",
    appliances: "🔌 Appliances",
    included: "✅ What's included",
    nothingIncluded: "Nothing included — utilities are extra",
    notSpecified: "Not specified",
    parking: "Parking",
    pets: "Pets",
    furnishing: "Furnishing",
    furnishedUnits: "Furnished units available",
    formTitle: "Interested in this property?",
    formSub: "A RentBolt agent will reach out within 24 hours to arrange a tour.",
    visitType: "Visit type",
    inPerson: "In-person",
    virtual: "Virtual",
    moveIn: "Move-in date",
    anything: "Anything we should know?",
    anythingPh: "Budget, must-haves, timing...",
    submit: "Book a visit →",
    disclaim: "Free. No commitment. We'll reach out within 24 hours.",
    doneTitle: "Request received",
    doneText: "A RentBolt agent will reach out shortly to arrange your visit.",
    browseMore: "Browse more buildings →",
  },

  saved: {
    metaTitle: "Saved homes — RentBolt",
    title: "Saved homes",
    none: "Nothing saved yet.",
    count: (n) => `${n} ${n === 1 ? "home" : "homes"} on your list.`,
    clear: "Clear list",
    emptyText: "Tap the heart on any listing to add it here.",
    browse: "Browse homes",
    helpTitle: "Want help with these?",
    helpText:
      "Send us your list and a local advisor will check availability, answer questions and arrange visits — at no cost to you.",
    namePh: "First and last name",
    emailPh: "you@email.com",
    phonePh: "(514) 555-0123",
    moveIn: "Desired move-in date",
    flexible: "I'm flexible",
    anything: "Anything we should know?",
    anythingPh: "e.g. I need parking and a quiet building",
    send: "Send my list",
    sending: "Sending…",
    done: "Sent. An advisor will be in touch shortly.",
  },
};

export default dict;
