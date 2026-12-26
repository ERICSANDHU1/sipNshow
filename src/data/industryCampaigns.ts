import type { LucideIcon } from "lucide-react";
import {
  BadgePercent, Building2, CalendarDays, CalendarPlus, Clock3,
  Dumbbell, GraduationCap, Handshake, MapPinned, Megaphone, Music2,
  Palette, QrCode, Store, Ticket, Users, Utensils, Zap,
} from "lucide-react";

export const process = [
  [Palette, "Customize your carton"],
  [Store, "Launch your campaign"],
  [QrCode, "Engage your audience"],
] as const;

export const panels = ["Front", "Side"] as const;
export const actions = [
  ["Get a Quote", "/get-a-quote"],
  ["Design Your Carton", "/design-your-carton"],
] as const;

type Story = [photo: string, alt: string, title: string, body: string];
export type Campaign = {
  icon: LucideIcon;
  title: string[];
  intro: string;
  steps: [string, string, string];
  benefitTitle: string;
  benefits: [LucideIcon, string, string][];
  print: {
    motif: "campus" | "office" | "music" | "fitness";
    edition: number;
    word: string;
    line: string;
    scan: string;
    colours: [string, string, string, string];
  };
  preview: [string, string];
  storiesTitle: string;
  stories: [Story, Story];
  faq: [string, string][];
  closing: [string, string];
};

export const campaigns: Partial<Record<string, Campaign>> = {
  campuses: {
    icon: GraduationCap,
    title: ["Make your", "campus", "unforgettable."],
    intro: "Turn every water carton into a connection between students, events and brands.",
    steps: [
      "Pair the fest name with your student team’s artwork. Reserve a spot for the sponsor.",
      "Choose a canteen or fest stall and agree on sale times with the organising committee.",
      "Link to the running order so students can find the next act between sets.",
    ],
    benefitTitle: "More than a fest poster.",
    benefits: [
      [CalendarDays, "A timetable that travels", "Students can take the programme from the food court to the main stage without carrying a leaflet."],
      [Users, "A way into campus life", "Give first-years a direct route to club registrations, even after the society stalls pack up."],
      [BadgePercent, "A useful sponsor offer", "Put a student discount beside a nearby café’s name, with the expiry date and redemption steps one scan away."],
    ],
    print: { motif: "campus", edition: 5, word: "FEST", line: "CAMPUS EDITION", scan: "FEST GUIDE", colours: ["#b69bfe", "#241259", "#ff5c32", "#fff292"] },
    preview: [
      "A varsity pennant and the college skyline frame the fest name. A sponsor can take the line just below it.",
      "The side panel points to a mobile fest guide with stage times, workshop registrations and sponsor offers.",
    ],
    storiesTitle: "On campus.",
    stories: [
      ["fest", "An outdoor audience watching a brightly lit stage", "Between two sets", "The opening band has just finished. At the canteen, a student buys water and scans the carton to check when the headliner starts. The same guide can show the quickest route back to the stage."],
      ["campus", "Groups gathered around tables for a student workshop", "A seat at the workshop", "At a society fair, a debate club can print its invitation on a limited run. A short sign-up form lets interested students choose a workshop after they’ve compared their timetables."],
    ],
    faq: [
      ["Can a student society request a quote?", "Yes. Share your college, proposed dates, expected attendance and a faculty or committee contact. Campus permissions need to be confirmed before a pilot."],
      ["Can we feature both the fest and its sponsor?", "Use the front for the fest identity and a supporting line for the sponsor. Send approved artwork from both teams for a print review."],
      ["What if a performance changes time?", "Link to a schedule your team can edit. Keep its address the same and update the running order on that page."],
      ["Is the water free for students?", "No. Students would buy the water. Paid advertising helps offset the price, which is agreed before the pilot."],
    ],
    closing: ["Bring your fest to life.", "Tell us your college, fest dates and expected crowd for a Delhi NCR pilot."],
  },
  offices: {
    icon: Building2,
    title: ["Make the", "water break", "count."],
    intro: "Put a new benefit, a team event or the café menu within reach of everyone taking a break.",
    steps: [
      "Choose one workplace message and match the print to your company or café identity.",
      "Plan a pilot with facilities at a staffed pantry or lunch counter, shift by shift.",
      "Give colleagues a direct link to the menu, benefits portal or team RSVP.",
    ],
    benefitTitle: "Beyond the inbox.",
    benefits: [
      [Utensils, "A menu at the table", "A café can introduce a lunch special where people are already deciding what to order."],
      [Clock3, "Room for every shift", "Schedule carton sales around different break times rather than relying on a single announcement."],
      [Handshake, "A clear benefits handoff", "Print the benefit in plain language and let the company’s own portal handle eligibility and sign-in."],
    ],
    print: { motif: "office", edition: 4, word: "PAUSE", line: "THE LUNCH CLUB", scan: "DAILY MENU", colours: ["#192d66", "#ebf6ff", "#54cbbd", "#ffce55"] },
    preview: [
      "An illustrated city block gives the office café its own lunchtime identity. The café or employer name sits under the masthead.",
      "A clean side panel leaves room for a daily menu code. The café can update its dishes without changing the printed address.",
    ],
    storiesTitle: "Around the office.",
    stories: [
      ["office", "A bright office corridor with glass meeting rooms", "The first week at a new desk", "A new hire stops by the café before induction. A welcome edition can point them to the employee portal for the floor plan, shuttle timings and a directory of helpful contacts."],
      ["meeting", "Colleagues sharing a table in a sunlit workspace", "Lunch with another team", "For a cross-team lunch series, put the theme on the front and the RSVP on the side. Colleagues can pick a table while they’re talking over lunch."],
    ],
    faq: [
      ["Who should coordinate an office pilot?", "A facilities lead or café operator can confirm the sales counter, storage space and daily shifts. Include HR if the message concerns employee benefits."],
      ["Can the code link to a private intranet?", "Yes. Use your usual sign-in page, not an access token. Check the link on an employee phone before approving the print."],
      ["Can our café change the menu every day?", "Keep one stable menu address and update the dishes on that page. Print a general invitation rather than prices that may change."],
      ["How should we estimate quantities for a hybrid team?", "Start with expected on-site attendance by day, not total headcount. Include shift changes and any all-hands dates when requesting a quote."],
    ],
    closing: ["Start at the lunch counter.", "Share your office location, shift pattern and café plans for a Delhi NCR pilot."],
  },
  events: {
    icon: Ticket,
    title: ["Give the", "crowd an", "encore."],
    intro: "Turn a festival water stop into a pocket guide to the next set, the right gate and the brands behind the show.",
    steps: [
      "Carry the show poster across the front panel and choose a clear sponsor credit.",
      "Map sales stalls to entry points and interval crowds with the venue crew.",
      "Invite fans to open the site map or find the next performance with one scan.",
    ],
    benefitTitle: "Built for show day.",
    benefits: [
      [MapPinned, "Directions in the crowd", "A venue map helps visitors find stages, exits and food stalls without heading back to the gate."],
      [Music2, "A flexible running order", "Print a link instead of set times. Your team can change the programme online when a soundcheck runs late."],
      [Megaphone, "A reason to visit the sponsor", "Pair a brand credit with an invitation to a listening booth or a timed activity in the festival village."],
    ],
    print: { motif: "music", edition: 2, word: "ECHO", line: "LIVE SESSIONS", scan: "STAGE MAP", colours: ["#ff6028", "#371547", "#b69bfe", "#ffed91"] },
    preview: [
      "A vinyl record and pulsing sound waves borrow their rhythm from a gig poster. The headline leaves a second line for the presenting brand.",
      "A high-contrast code points to a stage map. Put the sponsor booth on that map beside the places visitors need to find.",
    ],
    storiesTitle: "From gates to encore.",
    stories: [
      ["stage", "Festival fans cheering near the front of a crowd", "Finding the second stage", "Friends arrive just as the first set begins. At the entrance stall they buy water and open a site map, then choose a meeting point before splitting up for different acts."],
      ["festival", "Concert lights shining over an audience at night", "After the final track", "A live series can use a single event page throughout the weekend. After the show, swap the set list for an artist-approved playlist and details of the next date."],
    ],
    faq: [
      ["Can one print work across a whole weekend?", "Yes. Choose festival-wide artwork and a single address for the programme. Give each day its own tab on the destination page."],
      ["How do we plan for a rush at the interval?", "Share the doors-open time, set breaks, expected crowd and number of staffed stalls. The venue crew can then review storage and restocking needs."],
      ["What if mobile reception is poor?", "Keep a short direction or booth number in print and test the page at the venue. Essential information should also be available on event signage."],
      ["Can different stages have different sponsors?", "List the stages and sponsors in your enquiry. Separate print versions depend on quantities, approvals and how stock can be kept apart."],
    ],
    closing: ["Put your show in their hands.", "Send your dates, venue and estimated attendance to discuss an event pilot in Delhi NCR."],
  },
  gyms: {
    icon: Dumbbell,
    title: ["From first", "sip to next", "session."],
    intro: "Give members a simple way to book a class, meet a coach or bring a friend while they cool down.",
    steps: [
      "Choose a class or challenge and give it a bold studio-branded front panel.",
      "Plan sales at reception around morning arrivals and the evening class changeover.",
      "Send members straight to your booking page to choose their next session.",
    ],
    benefitTitle: "Make the next visit easier.",
    benefits: [
      [CalendarPlus, "Booking without the queue", "Let members check open slots on their phones while the front desk helps new arrivals."],
      [Zap, "A spotlight for new classes", "Feature a new format on the carton and link to a coach introduction with session length and equipment notes."],
      [Ticket, "A pass worth sharing", "Print a guest invitation that leads to your own trial terms and registration form."],
    ],
    print: { motif: "fitness", edition: 1, word: "PACE", line: "STRENGTH CLUB", scan: "BOOK A SLOT", colours: ["#1335ae", "#ecff65", "#5d88ff", "#f7faff"] },
    preview: [
      "Fast diagonal stripes and a barbell mark carry the studio colours. Put the training club’s name directly below the campaign title.",
      "The side gives members one action: open the timetable and reserve a spot through the studio’s existing booking service.",
    ],
    storiesTitle: "On the gym floor.",
    stories: [
      ["gym", "Dumbbells lined up beside a gym training area", "A first visit to the weights room", "A new member buys water at reception. A beginner edition can introduce the strength coach and link to the next equipment orientation, with the meeting point clearly marked."],
      ["class", "A group taking a guided mat class in a bright studio", "Bring a friend next time", "After a weekend mat class, a member spots the guest invitation on the side panel. They can share the trial page with a friend and choose a session together."],
    ],
    faq: [
      ["Can the code open our booking system?", "Use the mobile link for a specific class or timetable. Test it with a signed-out phone so new visitors can find the right sign-in or trial option."],
      ["What happens when a class is full?", "Link to live availability in your own booking system rather than printing a fixed slot. Show the next available class or a waitlist there."],
      ["Can we promote a guest pass?", "Yes. Provide the trial terms, expiry date and a registration page. Make any membership restrictions clear before the visitor books."],
      ["What do you need for a gym quote?", "Share the branch location, expected visits per shift, proposed dates and the reception counter’s storage capacity. We’ll review pilot feasibility before confirming."],
    ],
    closing: ["Ready for the next set?", "Tell us about your studio, busiest classes and preferred dates for a Delhi NCR pilot."],
  },
};
