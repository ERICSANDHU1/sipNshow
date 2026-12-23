"use client";
import { layers, stories } from "@/data/site";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const Products = dynamic(() => import("./StoryModels"), { ssr: false });
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const fills = ["#a9cdec66", "#3489ec", "#fff6df", "url(#foil)", "#c8dce288"];

export function Layers({
  progress: p,
  active,
}: {
  progress: number;
  active: boolean;
}) {
  const [selection, select] = useState<{ index: number; at: number } | null>(
    null,
  );
  const pick = (index: number | null) =>
    select(index === null ? null : { index, at: p });
  const picked =
    selection && Math.abs(selection.at - p) < 0.025 ? selection.index : null;
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const still = !active || reduced;
  const spread = still ? 1 : clamp((p - 0.44) / 0.24);
  const selected =
    picked ?? (still ? 2 : Math.floor(clamp((p - 0.61) / 0.37) * 4.99));
  const reveal = still ? 1 : clamp((p - 0.14) / 0.18);
  return (
    <div
      className={"layers" + (still ? " still" : "")}
      style={
        {
          "--iris": reveal * 92 + "vmax",
          "--rise": (still ? 0 : 1 - clamp((p - 0.26) / 0.16)) * 72 + "svh",
        } as CSSProperties
      }
      inert={!still && p < 0.32}
    >
      <div className="layer-copy">
        <small>Concept construction · Outside to inside</small>
        <h2>
          What is a gable-top <em>carton?</em>
        </h2>
        <p>
          Two folds meet at a sealed ridge above the water. The paperboard gives
          the pack its shape and flat faces for a brand message.
        </p>
        <div onMouseLeave={() => pick(null)} onBlur={() => pick(null)}>
          {layers.map(([name, detail], i) => (
            <button
              key={name}
              aria-pressed={i === selected}
              onPointerMove={() => pick(i)}
              onClick={() => pick(i)}
              onFocus={() => pick(i)}
            >
              <b>{name}</b>
              <span>{detail}</span>
            </button>
          ))}
        </div>
        <p className="note">
          Illustrative layers only. Final materials and thicknesses are subject
          to pilot testing.
        </p>
      </div>
      <svg
        className="diagram"
        viewBox="0 0 600 440"
        aria-label="Illustrative exploded view of carton layers"
        role="img"
      >
        <defs>
          <linearGradient id="foil" x2=".45" y2="1">
            <stop stopColor="#98a4ad" />
            <stop offset=".48" stopColor="#f9fafa" />
            <stop offset=".76" stopColor="#9399a0" />
            <stop offset="1" stopColor="#dfe4e8" />
          </linearGradient>
        </defs>
        {layers
          .map((_, i) => {
            const x = 191 + (i - 2) * (3 + spread * 72);
            const y = (i === selected ? -24 : 0) * spread;
            return (
              <g
                key={i}
                style={{ transition: "transform .18s ease-out" }}
                transform={`translate(${x} ${y})`}
              >
                <path
                  d="M0 57L74 45V396L0 379Z"
                  fill={fills[i]}
                  stroke="#35474d"
                  strokeOpacity=".38"
                />
                <path d="M74 45l4 2v347l-4 2" fill="#566569" opacity=".36" />
              </g>
            );
          })
          .reverse()}
        {layers.map(([name], i) => {
          const x = 228 + (i - 2) * (3 + spread * 72),
            y = 106 + i * 56;
          return (
            <g key={name} opacity={clamp((spread - 0.45) * 2)}>
              <path
                d={`M${x} 215L432 ${y}h16`}
                fill="none"
                stroke="#082d55"
                strokeWidth="1.2"
              />
              <circle cx={x} cy={215} r="4" />
              <rect
                x="448"
                y={y - 17}
                rx="17"
                width="148"
                height="34"
                stroke="#082d55"
                fill={i === selected ? "var(--layer-active)" : "#ffffff"}
              />
              <text
                x="522"
                y={y + 5}
                fill="var(--navy)"
                textAnchor="middle"
                fontSize="16"
                fontWeight="600"
              >
                {name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function Editions() {
  const root = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [load, setLoad] = useState(false);
  const [failure, setFailure] = useState(false);
  const [manual, setManual] = useState(false);
  const [choice, choose] = useState(0);
  useEffect(() => {
    const el = root.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px" },
    );
    observer.observe(el);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const range = el.offsetHeight - el.firstElementChild!.clientHeight;
      setManual(media.matches || range <= 0);
      setProgress(
        range > 0 ? clamp(-el.getBoundingClientRect().top / range) : 0,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
    };
  }, []);
  const p = manual ? (choice + 1) / 5 + 0.08 : progress;
  const index = Math.min(3, Math.floor(p * 5) - 1);
  const [name, first, last, body, venue, offer, bg, art] =
    stories[Math.max(0, index)];
  const size = index < 0;
  return (
    <div ref={root} className="editions" id="campaigns">
      <div
        className={"edition" + (size ? " sizing" : "")}
        style={{
          backgroundColor: size ? "var(--paper)" : bg,
          color: size || index === 3 ? "var(--night)" : "white",
        }}
      >
        <div aria-hidden className="watermark">
          {size ? "500" : name}
        </div>
        <div className="edition-text" key={index}>
          <small>
            {size
              ? "Carton format"
              : "0" + (index + 1) + " / 04 · Campaign concepts"}
          </small>
          <h2>
            {size ? (
              <>
                One size.
                <br />
                <em>Many settings.</em>
              </>
            ) : (
              <>
                <em>{first}</em> {last}.
              </>
            )}
          </h2>
          <p>
            {size
              ? "Our prototype holds 500 ml. A resealable cap lets you take it from a lecture to the walk home."
              : body}
          </p>
          {!size && (
            <dl>
              <div>
                <dt>Setting</dt>
                <dd>{venue}</dd>
              </div>
              <div>
                <dt>Campaign</dt>
                <dd>{offer}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>500 ml</dd>
              </div>
            </dl>
          )}
          <a href="#design">Design your carton ↗</a>
        </div>
        {size && (
          <strong className="volume">
            500 <sup>ml</sup>
          </strong>
        )}
        <div className="story-models">
          {load && !failure ? (
            <Products
              progress={p}
              art={size ? 3 : art}
              failed={() => setFailure(true)}
            />
          ) : (
            <Image
              src="/photo8.jpeg"
              fill
              unoptimized
              alt="SipNShow carton prototypes"
            />
          )}
        </div>
        <div className="edition-select">
          {stories.map(([label], i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => {
                choose(i);
                const el = root.current!;
                if (!manual)
                  window.scrollTo({
                    top:
                      scrollY +
                      el.getBoundingClientRect().top +
                      (el.offsetHeight - el.firstElementChild!.clientHeight) *
                        ((i + 1) / 5 + 0.08),
                    behavior: "instant",
                  });
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
