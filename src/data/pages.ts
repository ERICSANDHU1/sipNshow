import { industries } from "./site";

export const distribution = {
  slug: "distribution-partners",
  name: "Distribution partners",
  point: "We’re looking for venues in Delhi, Noida, Greater Noida and Gurugram to host a first commercial pilot.",
  plan: "Tell us who manages the counter, where stock can be stored and how many people visit on a typical day. We’ll discuss quantities, pricing and pickup arrangements before confirming a pilot.",
};
export const solutions = [distribution, ...industries];

export const guides = {
  "product/how-it-works": {
    title: "Sip. Scan. Grow.",
    intro: "Follow a 500 ml carton from the counter to a windowsill.",
    steps: [
      ["Sip", "During the proposed pilot, customers would buy water at a participating venue. A sponsor pays for a printed panel to help offset the price."],
      ["Scan", "Open the camera on your phone and point it at the campaign code. Check the advertiser’s offer terms and expiry date."],
      ["Grow", "After the last sip, remove the seed packet. Plant only the seeds, following the packet instructions for depth, light and watering. Follow local guidance for the empty carton."],
    ],
  },
  "resources/field-notes": {
    title: "Field notes",
    intro: "From a prototype to a pilot: what to check before printing a campaign.",
    steps: [
      ["Start with the counter", "A college festival might see a rush after a performance. Ask the organisers where people queue, who will replenish stock and how many cartons fit at the counter."],
      ["Test a printed panel", "Choose one message and one action. Print a sample at actual size, fold it around the carton and check that neither the seam nor your grip hides the code. Try it on several phones under venue lighting."],
      ["Plan for the last sip", "Check how easily people can find the seed packet and understand what to plant. Ask the venue where empty cartons should go and include that instruction at the counter."],
    ],
  },
};

export const views = [
  ["Lineup", "Drag to rotate the carton concepts."],
  ["Cap", "A screw cap lets you reseal the carton between sips."],
  ["Roof", "Two sloping folds meet at the sealed ridge."],
  ["Panel", "A flat face gives the sponsor room for a message."],
  ["QR", "A printed code could link to an advertiser’s offer."],
  ["Seeds", "The separate seed packet is a planting concept, not part of the carton body."],
] as const;
