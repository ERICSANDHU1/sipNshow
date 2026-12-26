"use client";
import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { SceneBoundary } from "./Showcase";
const Preview = dynamic(() => import("./PrintPreview"), { ssr: false });
const faces = ["Front", "Right", "Back", "Left"];
import { designer, email, venues } from "@/data/site";
import { ArrowUpRight, Rotate3D } from "lucide-react";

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
        <Link className="pill" href="/contact">
          Contact us <ArrowUpRight size={18} />
        </Link>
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

export function SimpleContact({ quote = false }: { quote?: boolean }) {
  return (
    <section id="contact" className="split">
      <div>
        <small>{quote ? "Campaign enquiries" : "Enquiries"}</small>
        <h2>{quote ? "Request a quotation" : "Let's talk."}</h2>
        <p>
          {quote ? "Tell us where and when you need cartons." : "Ask anything about SipNShow."} Your message will open in your default
          email app so you can review it before sending.
          {" "}<a href={"mailto:" + email}>{email}</a>
        </p>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const city = new URLSearchParams(location.search).get("city");
          if (!quote && city) form.set("Pilot city", city.slice(0, 60));
          const body = Array.from(
            form,
            ([key, value]) => key + ": " + value,
          ).join("\n");
          location.href =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent(quote ? "SipNShow quote request" : "SipNShow enquiry") +
            "&body=" +
            encodeURIComponent(body);
        }}
      >
        <label>
          Your name
          <input required name="Name" autoComplete="name" />
        </label>
        <label>
          Your email
          <input required type="email" name="Email" autoComplete="email" />
        </label>
        {quote && (
          <>
            <label>City<input name="City" required maxLength={60} /></label>
            <label>Carton quantity<input name="Cartons" type="number" min="1" step="1" required /></label>
            <label>Venue<select name="Venue">{venues.map(v => <option key={v}>{v}</option>)}<option>Other</option></select></label>
            <label>Preferred date<input name="Date" type="date" /></label>
          </>
        )}
        <label className="wide">
          {quote ? "Campaign requirements" : "Your question"}
          <textarea required name="Message" maxLength={1200} />
        </label>
        <button className="pill wide" type="submit">
          Open email draft <ArrowUpRight />
        </button>
      </form>
    </section>
  );
}
