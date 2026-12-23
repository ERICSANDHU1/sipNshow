"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import { SceneBoundary } from "./Showcase";
const Preview = dynamic(() => import("./PrintPreview"), { ssr: false });
const faces = ["Front", "Right", "Back", "Left"];
import { designer, email, rate, venues } from "@/data/site";
import { ArrowUpRight, Rotate3D } from "lucide-react";

const types = [
  "Advertise with us",
  "Distribution partner",
  "Product samples",
  "Custom branding",
  "Event collaboration",
  "General enquiry",
];
export function Designer() {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  const [broken, setBroken] = useState(false);
  const [angle, rotate] = useState(0);
  const drag = useRef<{ id: number; x: number; angle: number } | null>(null);
  const fail = useCallback(() => setBroken(true), []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);
  const [logo, setLogo] = useState("");
  const [colour, setColour] = useState("#082d55");
  const [line, setLine] = useState("Your brand here");
  const [panel, setPanel] = useState("Front");
  return (
    <section id="design" className="split mint">
      <div className="designer-intro">
        <small>Custom branding</small>
        <h2>Design your carton.</h2>
        <p>{designer.intro}</p>
      </div>
      <form
        onSubmit={(event) => event.preventDefault()}
        onReset={() => {
          setLogo("");
          setLine("Your brand here");
          setColour("#082d55");
          setPanel("Front");
          rotate(0);
          setBroken(false);
        }}
      >
        <label>
          Campaign text
          <input
            maxLength={42}
            value={line}
            onChange={(e) => setLine(e.target.value)}
          />
        </label>
        <label>
          Ink colour
          <input
            type="color"
            value={colour}
            onChange={(e) => setColour(e.target.value)}
          />
        </label>
        <label>
          Logo (PNG or JPEG)
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setLogo("");
              setBroken(false);
              if (!file) return;
              if (
                !["image/png", "image/jpeg"].includes(file.type) ||
                file.size > 5000000
              ) {
                alert("Choose a PNG or JPEG under 5 MB.");
                e.target.value = "";
                return;
              }
              const reader = new FileReader();
              reader.onload = () => {
                if (e.target.files?.[0] === file)
                  setLogo(String(reader.result));
              };
              reader.readAsDataURL(file);
            }}
          />
        </label>
        <label>
          Panel
          <select
            value={panel}
            onChange={(e) => {
              setPanel(e.target.value);
              rotate(0);
            }}
          >
            {faces.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <button type="reset">Reset design</button>
        <a className="pill" href="#quote">
          {designer.quote} <ArrowUpRight size={18} />
        </a>
      </form>
      <div className="studio" ref={stage}>
        <div className="studio-meta">
          <span>500 ml / {panel}</span>
          <span>{broken ? "Flat proof" : "3D preview"}</span>
        </div>
        {visible && !broken ? (
          <>
            <div
              className="studio-stage"
              role="group"
              aria-label={designer.preview}
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0) return;
                drag.current = { id: event.pointerId, x: event.clientX, angle };
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                const start = drag.current;
                if (!start || start.id !== event.pointerId) return;
                const turn = (event.clientX - start.x) * 360 / event.currentTarget.clientWidth;
                rotate(Math.round(((start.angle + turn + 540) % 360 + 360) % 360 - 180));
              }}
              onLostPointerCapture={() => { drag.current = null; }}
            >
              <SceneBoundary failed={fail}>
                <Preview
                  logo={logo}
                  colour={colour}
                  line={line}
                  face={faces.indexOf(panel)}
                  angle={angle}
                  failed={fail}
                />
              </SceneBoundary>
            </div>
            <div className="studio-hint">
              <Rotate3D size={17} aria-hidden="true" />
              <span>{designer.hint}</span>
              <span>{designer.touchHint}</span>
              <span>{designer.manualHint}</span>
            </div>
            <label className="rotation">
              Rotate
              <input
                aria-label="Rotate carton"
                type="range"
                min="-180"
                max="180"
                value={angle}
                onChange={(e) => rotate(+e.target.value)}
              />
              <output>{angle}°</output>
            </label>
          </>
        ) : (
          <div className="proof" style={{ color: colour }}>
            <small>{panel} · Panel proof</small>
            {logo && <div style={{ backgroundImage: "url(" + logo + ")" }} />}
            <strong>{line}</strong>
            <b>sipnshow</b>
          </div>
        )}
      </div>
    </section>
  );
}

export function Campaign() {
  const [quantity, setQuantity] = useState("1000");
  const [panels, setPanels] = useState(1);
  const [city, setCity] = useState("Noida");
  const [audience, setAudience] = useState(venues[0]);
  const [days, setDays] = useState("7");
  const [partnerQty, setPartnerQty] = useState("");
  const [type, setType] = useState(types[0]);
  const [requested, setRequested] = useState(false);
  useEffect(() => {
    function selectEnquiry(e: MouseEvent) {
      const link =
        e.target instanceof Element
          ? e.target.closest<HTMLAnchorElement>("a[data-enquiry]")
          : null;
      if (!link) return;
      setType(link.dataset.enquiry!);
      setRequested(false);

      if (link.dataset.venue) setAudience(link.dataset.venue);
      if (link.dataset.city) setCity(link.dataset.city);
    }
    document.addEventListener("click", selectEnquiry);
    return () => document.removeEventListener("click", selectEnquiry);
  }, []);
  const valid = [days, quantity].every(
    (v) => Number.isSafeInteger(+v) && +v > 0 && +v <= 10000000,
  );
  const price = valid
    ? "₹" + (+quantity * panels * rate).toLocaleString("en-IN")
    : "Check quantity and duration";
  return (
    <>
      <section id="quote" className="split dark">
        <div>
          <small>Campaign calculator</small>
          <h2>Plan your campaign.</h2>
          <p>
            ₹{rate} per panel per carton. Audience, city and duration inform the
            final quote, not this estimate.
          </p>
          {valid && (
            <div className="cost-line">
              {(+quantity).toLocaleString("en-IN")} cartons × {panels}{" "}
              {panels === 1 ? "panel" : "panels"} × ₹{rate}
            </div>
          )}
          <h3 aria-live="polite">{price}</h3>Indicative only · Subject to
          confirmation
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setType(types[0]);
            setRequested(true);
            location.hash = "contact";
          }}
        >
          <label>
            Target audience
            <select
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
            >
              {venues.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            City
            <input
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>
          <label>
            Cartons
            <input
              required
              type="number"
              min="1"
              max="10000000"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </label>
          <label>
            Advertising panels
            <select value={panels} onChange={(e) => setPanels(+e.target.value)}>
              {[1, 2, 3, 4].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Duration (days)
            <input
              type="number"
              required
              min="1"
              max="10000000"
              value={days}
              onChange={(e) => setDays(e.target.value)}
            />
          </label>
          <button className="pill wide">
            Request Detailed Quote <ArrowUpRight />
          </button>
        </form>
      </section>
      <section id="contact" className="split">
        <div>
          <small>Enquiries</small>
          <h2>Let’s talk.</h2>
          {requested && type === types[0] && (
            <p className="brief">
              <b>{price}</b>
              <br />
              {audience} · {city}
              <br />
              {Number(quantity).toLocaleString("en-IN")} cartons · {panels}{" "}
              {panels === 1 ? "panel" : "panels"} · {days} days
              <br />
              <a href="#quote">Edit estimate</a>
            </p>
          )}
          <p>
            Open a draft in your email app, review it and press send there. No
            email app? Write directly to <a href={"mailto:" + email}>{email}</a>
            .
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const body =
              Array.from(
                new FormData(e.currentTarget),
                ([k, v]) => k + ": " + v,
              ).join("\n") +
              (type === types[1]
                ? "\nVenue: " + audience
                : type === types[0] && requested
                  ? "\n" +
                    audience +
                    ", " +
                    panels +
                    " panel(s), " +
                    days +
                    " days. Estimate: " +
                    price
                  : "");
            location.href =
              "mailto:" +
              email +
              "?subject=" +
              encodeURIComponent("SipNShow: " + type) +
              "&body=" +
              encodeURIComponent(body);
          }}
        >
          <label>
            Full name
            <input required pattern=".*\S.*" name="Name" />
          </label>
          <label>
            Company name
            <input name="Company" />
          </label>
          <label>
            Email
            <input required type="email" name="Email" />
          </label>
          <label>
            Phone number
            <input
              required
              type="tel"
              pattern="[+]?[0-9]( *[0-9]){7,14}"
              name="Phone"
            />
          </label>
          <label>
            City
            <input
              required
              pattern=".*\S.*"
              name="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>
          <label>
            Estimated quantity
            <input
              required={type === types[0]}
              type="number"
              min="1"
              max="10000000"
              name="Quantity"
              placeholder="If known"
              value={type === types[0] ? quantity : partnerQty}
              onChange={(e) =>
                type === types[0]
                  ? setQuantity(e.target.value)
                  : setPartnerQty(e.target.value)
              }
            />
          </label>
          <label className="wide">
            Enquiry type
            <select
              name="Enquiry"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              {types.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          {type === types[1] && (
            <label className="wide">
              Venue
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
              >
                {venues.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          )}
          <label className="wide">
            Message
            <textarea name="Message" maxLength={600} />
          </label>
          <button className="pill wide">
            Open email draft <ArrowUpRight />
          </button>
        </form>
      </section>
    </>
  );
}
