export const email = "sipnshow7@gmail.com";
export const rate = 9;
export const venues = [
  "Colleges & universities",
  "Corporate offices",
  "Events & festivals",
  "Gyms",
  "Hotels & restaurants",
  "Marathons",
  "Conferences",
  "Travel",
];
export const navigation = {
  brand: "sipnshow",
  home: "SipNShow home",
  label: "Main",
  menu: "Open menu",
  close: "Close menu",
  quote: "Get a quote",
  items: [
    {
      label: "Product",
      id: "product",
      links: [
        ["Water cartons", "product"],
        ["500 ml prototype", "prototype"],
        ["Sip. Scan. Grow.", "journey"],
        ["Custom branding", "design"],
      ],
    },
    {
      label: "Solutions",
      id: "solutions",
      links: [
        ["Distribution partners", "distribution"],
        ...venues.map((venue, index) => [venue, "venue" + index] as const),
      ],
    },
    { label: "Advertise with us", target: "advertise" },
    { label: "Sustainability", target: "grow" },
    { label: "About us", target: "about" },
    {
      label: "Resources",
      id: "resources",
      links: [
        ["Field notes", "notes"],
        ["FAQs", "faq"],
        ["Contact us", "contact"],
      ],
    },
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
    "Choose a quantity and panel count in the calculator, then share your brief by email for a confirmed quote.",
  ],
  [
    "How do I plant the seeds?",
    "Remove the seed component, not the whole carton. Follow the variety’s instructions for planting depth, water and sunlight.",
  ],
  [
    "Can I customise the carton?",
    "Yes. Try a local panel preview below the prototype gallery, then discuss print requirements with us.",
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
export const photos = [
  "Carton lineup",
  "Advertising panel",
  "QR panel",
  "Prototype family",
  "Folded ridge",
  "Front panels",
  "500 ml front",
  "Three panel views",
  "Resealable cap",
];

export const tour = [
  { name: "Lineup", at: 0, text: "" },
  {
    name: "Cap",
    at: 0.38,
    text: "Twist the cap to open the carton. Screw it back on between sips.",
  },
  {
    name: "Roof",
    at: 0.53,
    text: "Two sloping folds meet at the sealed ridge that gives a gable-top carton its name.",
  },
  {
    name: "Panel",
    at: 0.69,
    text: "Each flat face gives a brand room for artwork. The panel lifts away here to show the print area.",
  },
  {
    name: "QR",
    at: 0.84,
    text: "A printed code can link to an offer or campaign. This illustration isn’t a live code.",
  },
  {
    name: "Seeds",
    at: 1,
    text: "The proposed seed packet comes off separately. Plant the seeds, not the carton.",
  },
] as const;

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
    href: "#design",
    action: "Design your carton",
    enquiry: undefined,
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
    href: "#contact",
    action: "Discuss a pilot",
    enquiry: "Distribution partner",
  },
];
export const sceneLoading = "Loading 3D preview…";
