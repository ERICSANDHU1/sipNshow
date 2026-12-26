import Link from "next/link";
import Image from "next/image";
import { Editions } from "@/components/Story";
import Showcase from "@/components/Showcase";
import ProductExperience from "@/components/product-experience/ProductExperience";
import { SimpleContact, Designer } from "@/components/Campaign";
import { industries, faq, venues, services } from "@/data/site";
import {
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
            <Link className="pill outline" href="/prototype">
              See the prototype
            </Link>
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
              <Link href={item.href}>
                {item.action} →
              </Link>
            </div>
          </article>
        ))}
      </section>
      <Editions />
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
                <Link
                  href={`/contact?city=${encodeURIComponent(city)}`}
                >
                  {city}
                </Link>
              </span>
            ))}
          </div>
          <div className="venues">
            {venues.map((v, i) => (
              <Link
                key={v}
                href={`/solutions/${industries[i].slug}`}
              >
                {v}
                <ArrowUpRight />
              </Link>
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
          <Link href="/contact">
            Ask about samples ↗
          </Link>
        </div>
      </section>
      <section id="faq" className="split">
        <div>
          <small>Before you get started</small>
          <h2>Questions?</h2>
          <p>Need a sample or a quote for a specific event?</p>
          <Link href="/contact" className="pill">
            Talk to us <ArrowUpRight />
          </Link>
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
      <SimpleContact />
    </main>
  );
}
