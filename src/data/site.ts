export const email = "sipnshow7@gmail.com";
export const industries = [
  { slug: "campuses", name: "Colleges & universities", point: "Pair a college fest schedule with a QR link to the next performance.", plan: "Count expected visitors by day and agree on pickup points with the student team." },
  { slug: "offices", name: "Corporate offices", point: "Use the lunch counter to introduce an employee benefit or a new café menu.", plan: "Estimate attendance by shift and check which floors have staffed counters." },
  { slug: "events", name: "Events & festivals", point: "Give visitors a site map or a sponsor offer on the carton they buy at a stall.", plan: "Map peak entry times, stall locations and stock for each session." },
  { slug: "gyms", name: "Gyms", point: "Invite members to book a trial class with a code on a post-workout carton.", plan: "Choose a reception counter and estimate footfall around the busiest classes." },
  { slug: "hospitality", name: "Hotels & restaurants", point: "Link guests to a seasonal menu or local guide from a branded table setting.", plan: "Specify covers per service, languages and the dates the menu will be available." },
  { slug: "marathons", name: "Marathons", point: "Give finishers a link to race photos or recovery information at the finish village.", plan: "Coordinate pickup with the race organiser and keep it separate from on-course hydration." },
  { slug: "conferences", name: "Conferences", point: "Put the agenda and speaker updates within reach during breaks.", plan: "Share registration counts, session timings and the sponsor approval deadline." },
  { slug: "travel", name: "Travel", point: "Let travellers scan for a destination guide at a departure lounge.", plan: "Confirm operator permissions, daily passenger counts and space at the counter." },
];
export const venues = industries.map(item => item.name);
export const navigation = {
  brand: "sipnshow",
  home: "SipNShow home",
  label: "Main",
  menu: "Open menu",
  close: "Close menu",
  quote: "Get a quote",
  items: [
    { label: "Product", href: "/product", links: [
      ["Water cartons", "/product"],
      ["See the prototype", "/prototype"],
      ["Sip. Scan. Grow.", "/product/how-it-works"],
      ["Design your carton", "/design-your-carton"],
    ] },
    { label: "Solutions", href: "/solutions", links: [
      ["Distribution partners", "/solutions/distribution-partners"],
      ...industries.map(item => [item.name, "/solutions/" + item.slug] as const),
    ] },
    { label: "Advertise with us", href: "/advertise-with-us" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "About us", href: "/about-us" },
    { label: "Resources", href: "/resources", links: [
      ["Field notes", "/resources/field-notes"],
      ["FAQs", "/resources/faqs"],
      ["Contact us", "/contact"],
    ] },
  ],
} as const;
export const faq = [
  [
    "What is SipNShow?",
    "We’re developing a paper-based water carton that carries advertising, QR offers and a removable seed component.",
  ],
  [
    "How does advertising work?",
    "Brands pay for printed panels. That income helps offset the cost of the water and packaging.",
  ],
  [
    "What is a gable-top carton?",
    "The top folds into two sloping faces that meet at a sealed ridge, like a little roof.",
  ],
  [
    "How can I advertise?",
    "Share your audience, location and requirements by email for a confirmed quote.",
  ],
  [
    "How do I plant the seeds?",
    "Remove the seed component, not the whole carton. Follow the variety’s instructions for planting depth, water and sunlight.",
  ],
  [
    "Can I customise the carton?",
    "Yes. Preview your artwork in the carton designer, then discuss print requirements with us.",
  ],
  [
    "Where is SipNShow available?",
    "We’re preparing a first pilot in Delhi NCR. Retail availability has not been announced.",
  ],
  [
    "How can my college partner with SipNShow?",
    "Select distribution partner in the enquiry form. Tell us about your campus, likely quantities and preferred dates.",
  ],
  [
    "Is the entire carton biodegradable?",
    "We make no such claim. Only the seed component is meant for planting. Follow local disposal guidance for the carton and cap.",
  ],
];
export const designer = {
  intro: "Choose a panel and add your message or logo. Your artwork stays on this device.",
  hint: "Move to tilt. Drag to rotate.",
  touchHint: "Swipe to rotate",
  manualHint: "Drag or use the slider",
  preview: "Interactive 500 ml carton preview",
  quote: "Get a quote",
};

export const layers = [
  ["Outer finish", "Helps protect the artwork"],
  ["Print", "Carries the campaign"],
  ["Paperboard", "Gives the carton its shape"],
  ["Barrier", "Helps protect the contents"],
  ["Inner seal", "Keeps liquid inside"],
];
export const stories = [
  [
    "Campus",
    "Campus",
    "days",
    "A festival line, a student fair or a busy canteen. Put a student offer on the pack and link to it with a QR code.",
    "College festivals",
    "Student offers",
    "#136c9a",
    2,
  ],
  [
    "Fitness",
    "Race",
    "day",
    "A race bib gets put away. A carton stays in hand on the walk past the finish line. Give runners an offer for their next session.",
    "Gyms and runs",
    "Trial passes",
    "#2645a2",
    1,
  ],
  [
    "Events",
    "Live",
    "events",
    "Give listeners a way back to the music. A code on the carton could open the lineup, a playlist or the next show.",
    "Concerts",
    "Event links",
    "#44378b",
    5,
  ],
  [
    "Your brand",
    "Your",
    "campaign",
    "Choose your colours, add a message and preview a panel. We’ll work through artwork and distribution together before print.",
    "Delhi NCR pilot",
    "Custom artwork",
    "#b8e5ff",
    3,
  ],
] as const;

export const services = [
  {
    title: ["Custom", "branding"],
    image: "/iris-carton.png",
    alt: "SipNShow concept carton with purple irises on ivory packaging",
    description:
      "See how your logo, colours and message fit on a water carton. Preview the artwork here, then tell us where you’d like to run your campaign.",
    metric: "500 ml",
    detail: "prototype carton",
    tags: ["Hotels & cafés", "Weddings", "Brand launches"],
    href: "/design-your-carton",
    action: "Design your carton",
  },
  {
    title: ["Distribution", "partners"],
    image: "/valley-carton.png",
    alt: "SipNShow concept carton with an illustrated blue river and green hills",
    description:
      "Host a water pilot at your campus, office or event. Tell us how many people you expect and where they’ll pick up a carton so we can plan the pilot with you.",
    metric: "Delhi NCR",
    detail: "planned pilot region",
    tags: ["Campuses", "Workplaces", "Events"],
    href: "/contact",
    action: "Discuss a pilot",
  },
];
export const sceneLoading = "Loading 3D preview…";
