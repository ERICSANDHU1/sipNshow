import Image from "next/image";
import { Editions } from "@/components/Story";
import Showcase from "@/components/Showcase";
import ProductExperience from "@/components/product-experience/ProductExperience";
import Header, { Logo } from "@/components/Header";
import Gallery from "@/components/Gallery";
import { Campaign, Designer } from "@/components/Campaign";
import { email, faq, venues, services } from "@/data/site";
import {
  ArrowDown,
  ArrowUpRight,
  Droplet,
  ScanQrCode,
  Sprout,
  Milk,
  Hand,
  Leaf,
  Flower2,
  Sun,
} from "lucide-react";

const steps = [
  {
    icon: Droplet,
    name: "Sip",
    text: "Buy a carton at a participating venue during the pilot. The printed ad helps cover the cost.",
  },
  {
    icon: ScanQrCode,
    name: "Scan",
    text: "Point your phone camera at the campaign code to open an offer from the advertiser.",
  },
  {
    icon: Sprout,
    name: "Grow",
    text: "After your last sip, take out the seed packet. Sow the seeds and follow the planting instructions.",
  },
];
export default function Home() {
  return (
    <>
      <Header />
      <main id="home">
        <section className="hero">
          <small>Delhi NCR pilot · 500 ml paper-based water cartons</small>
          <h1>Put your brand on water.</h1>
          <Showcase>
            <p>
              Sponsor a panel on a water carton for a college fest, office or
              event. Your ad helps keep the price of drinking water down.
            </p>
            <div className="actions">
              <a className="pill" href="#quote">
                Get a quote
              </a>
              <a className="pill outline" href="#prototype">
                See the prototype
              </a>
            </div>
            <ul className="specs">
              <li>500 ml prototype</li>
              <li>Resealable cap</li>
              <li>QR campaigns</li>
              <li>Delhi NCR pilot</li>
            </ul>
          </Showcase>
        </section>
        <ProductExperience />
        <section className="compare" id="product" tabIndex={-1}>
          <small>Cartons and plastic bottles</small>
          <h2>
            Drinking water. Different <em>packaging.</em>
          </h2>
          <p>
            Compare the SipNShow concept with common packaging formats.
            Materials and recycling options vary by supplier and location.
          </p>
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>SipNShow</th>
                <th>Plastic bottle</th>
                <th>Standard carton</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Body", "Paper-based", "Plastic", "Paper-based"],
                [
                  "Brand space",
                  "Up to four flat faces",
                  "Label or sleeve",
                  "Printed panels",
                ],
                [
                  "Closure",
                  "Screw cap",
                  "Typically screw cap",
                  "Varies by format",
                ],
                [
                  "Campaign",
                  "Printed QR offer",
                  "Label dependent",
                  "Artwork dependent",
                ],
                [
                  "After use",
                  "Separate seed packet planned",
                  "Follow local guidance",
                  "Follow local guidance",
                ],
              ].map(([key, ...values]) => (
                <tr key={key}>
                  <th>{key}</th>
                  {values.map((v, i) => (
                    <td key={i}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="services" id="services">
          <small>Working with SipNShow</small>
          <h2>
            Put your name <em>on a carton.</em>
          </h2>
          {services.map((item, index) => (
            <article key={item.image}>
              <div
                className={
                  index === 0 ? "service-image first" : "service-image second"
                }
              >
                <Image
                  fill
                  src={item.image}
                  sizes="(max-width:800px) 92vw, 43vw"
                  alt={item.alt}
                />
              </div>
              <div className="service-copy">
                <small>0{index + 1}</small>
                <h3>
                  {item.title[0]}
                  <br />
                  {item.title[1]}
                </h3>
                <p>{item.description}</p>
                <div className="service-stat">
                  <strong>{item.metric}</strong>
                  <span>{item.detail}</span>
                </div>
                <ul>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a href={item.href} data-enquiry={item.enquiry}>
                  {item.action} →
                </a>
              </div>
            </article>
          ))}
        </section>
        <Editions />
        <section className="split anatomy" id="prototype">
          <Gallery />
          <div>
            <small>Prototype gallery · 500 ml</small>
            <h2>
              The original <em>prototype.</em>
            </h2>
            <p>
              The paper-based body folds into a sealed ridge, with a screw cap
              on one slope. Each flat side gives a brand room for a message, a
              design or a campaign code.
            </p>
            <p>
              These photos show our first samples. The printed labels are
              drafts, not certifications or final specifications.
            </p>
            <dl>
              {[
                ["Body", "Paper-based"],
                ["Closure", "Screw cap"],
                ["Campaign", "Up to four panels"],
                ["Seed component", "For planting separately"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a className="pill" href="#design">
              Try your artwork <ArrowDown />
            </a>
          </div>
        </section>
        <section id="journey" className="mint">
          <small>How it works</small>
          <h2>
            From the first sip <em>to the first leaf.</em>
          </h2>
          <div className="steps">
            {steps.map(({ name, text, icon: Icon }) => (
              <article key={name}>
                <Icon />
                <h3>{name}.</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="advertise" className="split dark">
          <div>
            <small>For advertisers</small>
            <h2>
              Put your brand <em>in their hands.</em>
            </h2>
            <p>
              Choose the audience, the venue and the panels. Print an offer on
              one side and use a QR code to take people straight to your
              campaign.
            </p>
            <p>
              We plan to add distribution reports, scan counts and conversion
              tracking after the pilot.
            </p>
            <a href="#quote" className="pill">
              Estimate your campaign <ArrowUpRight />
            </a>
          </div>
          <figure>
            <video
              aria-label="A hand turns the sample carton to reveal its advertising panels"
              muted
              playsInline
              controls
              preload="none"
              poster="/photo4.jpeg"
              src="/prototype.mp4"
            />
            <figcaption>
              Prototype film · A turn around the printed panels
            </figcaption>
          </figure>
        </section>
        <Designer />
        <section id="distribution" className="dark">
          <small>Proposed distribution · Delhi NCR</small>
          <h2>
            Host a pilot in <em>Delhi NCR.</em>
          </h2>
          <div className="pilot">
            <div
              className="region"
              aria-label="Schematic of proposed Delhi NCR pilot cities"
            >
              {["Delhi", "Noida", "Greater Noida", "Gurugram"].map((city) => (
                <span key={city}>
                  <a
                    href="#contact"
                    data-city={city}
                    data-enquiry="Distribution partner"
                  >
                    {city}
                  </a>
                </span>
              ))}
            </div>
            <div className="venues">
              {venues.map((v, i) => (
                <a
                  key={v}
                  id={"venue" + i}
                  href="#contact"
                  data-enquiry="Distribution partner"
                  data-venue={v}
                >
                  {v}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
          <p>
            We’re inviting venues in Delhi, Noida, Greater Noida and Gurugram to
            join our first pilot. Choose a city or venue type to start an
            enquiry.
          </p>
        </section>
        <section id="grow" className="mint">
          <small>Seed packet concept · After use</small>
          <h2>
            Last sip. <em>First leaf.</em>
          </h2>
          <div className="growth">
            {[Milk, Droplet, Hand, Sun, Sprout, Flower2].map((Icon, i) => (
              <div key={i}>
                <Icon />
                {
                  [
                    "Open",
                    "Finish",
                    "Remove seeds",
                    "Sow in soil",
                    "Watch for shoots",
                    "Tend the plant",
                  ][i]
                }
              </div>
            ))}
          </div>
          <p>
            Plant the seed component, not the carton. Follow the seed
            instructions for sunlight and watering. Germination depends on
            growing conditions.
          </p>
          <h3>
            <Leaf /> Future materials
          </h3>
          <p>
            We want to use agricultural waste such as rice straw for the carton
            and explore sugarcane-based caps. Plastic-free packaging is a
            research goal, not a feature of this prototype.
          </p>
        </section>

        <section id="about" className="mint split">
          <div>
            <small>About SipNShow</small>
            <h2>
              Pay less.
              <br />
              <em>Drink more.</em>
            </h2>
          </div>
          <div id="notes">
            <h3>From the first prototype to the pilot</h3>
            <p>
              Could switching away from a conventional plastic bottle be
              affordable? We started SipNShow with a simple idea: let
              advertising cover part of the packaging cost instead of passing it
              all on to the person buying water.
            </p>
            <p>
              Our team has built a prototype and tested the seed concept. Now
              we’re preparing for our first commercial pilot in Delhi NCR.
            </p>
            <a href="#contact" data-enquiry="Product samples">
              Ask about samples ↗
            </a>
          </div>
        </section>
        <section id="faq" className="split">
          <div>
            <small>Before you get started</small>
            <h2>Questions?</h2>
            <p>Need a sample or a quote for a specific event?</p>
            <a href="#contact" className="pill">
              Talk to us <ArrowUpRight />
            </a>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <Campaign />
      </main>

      <footer className="dark">
        <Logo />
        <p>Paper-based water cartons for brand campaigns in India.</p>
        <div className="footer-links">
          <div>
            <strong>Cartons</strong>
            <a href="#product">Products</a>
            <a href="#journey">How it works</a>
            <a href="#design">Custom branding</a>
          </div>
          <div>
            <strong>Campaigns</strong>
            <a href="#advertise">Advertising</a>
            <a href="#distribution">Distribution</a>
            <a href="#quote">Get a quote</a>
          </div>
          <div>
            <strong>Company</strong>
            <a href="#grow">Sustainability</a>
            <a href="#about">About</a>
          </div>
          <div>
            <strong>Contact</strong>
            <a href="#contact">Enquiries</a>
            <a href={"mailto:" + email}>{email}</a>
          </div>
        </div>
        <details>
          <summary>Privacy policy</summary>
          <p>
            Panel artwork stays in your browser. Enquiry details pass to your
            email app when you open a draft. If you send it, we use the details
            to respond. Contact us by email for deletion requests.
          </p>
        </details>
        <details>
          <summary>Terms and conditions</summary>
          <p>
            Previews and estimates are illustrative, not orders. Availability,
            pricing and artwork require written confirmation. Only use designs
            you have permission to reproduce.
          </p>
        </details>
        © 2026 SipNShow
      </footer>
    </>
  );
}
