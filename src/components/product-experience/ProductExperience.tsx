"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, ScanLine } from "lucide-react";
import { anatomy, campaigns, chapters, storyUI as ui } from "@/data/experience";
import styles from "./experience.module.css";

type Studio = ReturnType<typeof import("./studio").createStudio>;
const number = (n: number) => String(n + 1).padStart(2, "0");
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mobileOrder = [1, 2, 0, 3, 4, 5];
const positions = [
  [0.255, 0.52],
  [0.745, 0.21],
  [0.255, 0.24],
  [0.745, 0.49],
  [0.745, 0.73],
  [0.255, 0.75],
];

function Actions({ final = false }) {
  return (
    <div className={styles.actions}>
      <a href="#quote">
        {ui.advertise} <ArrowUpRight size={16} />
      </a>
      {final && (
        <a href="#distribution">
          {ui.partner} <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}

function StillCarton() {
  return (
    <svg
      className={styles.still}
      viewBox="0 0 240 310"
      role="img"
      aria-label={ui.view}
    >
      <ellipse cx="119" cy="289" rx="109" ry="9" fill="#082d5514" />
      <path d="M46 77 168 88 200 65 200 275 168 295 46 285Z" fill="#d6d9cc" />
      <path d="M46 77 168 88V295L46 285Z" fill="#fffdf4" stroke="#dddacf" />
      <path d="M46 77 65 40 184 50 168 88Z" fill="#edeade" />
      <path d="M65 40V26L184 36V50Z" fill="#d8d7cb" />
      <path d="M168 88 184 50 200 65Z" fill="#bfbdae" />
      <g transform="rotate(5 110 62)" fill="#fff" stroke="#b9b9b0">
        <path d="M97 49v12a19 8 0 0 0 38 0V49Z" />
        <ellipse cx="116" cy="49" rx="19" ry="8" />
      </g>
      <g transform="skewY(5)">
        <image href="/icon.svg" x="88" y="87" width="38" height="54" />
        <text
          x="107"
          y="165"
          textAnchor="middle"
          fontWeight="800"
          fontSize="21"
          fill="#082d55"
        >
          sipnshow
        </text>
        <path d="M46 197C99 230 106 155 168 190V280H46Z" fill="#95d0ff" />
        <path d="M46 211C99 244 106 169 168 204V280H46Z" fill="#3a9be4" />
        <path d="M46 228C99 261 106 186 168 221V280H46Z" fill="#082d55" />
        <text
          x="107"
          y="266"
          textAnchor="middle"
          fontWeight="600"
          fontSize="13"
          fill="white"
        >
          500 ml
        </text>
      </g>
    </svg>
  );
}

function Reading() {
  return (
    <div className={styles.reading}>
      <div className={styles.kicker}>{ui.theme}</div>
      <StillCarton />
      {chapters.map(([at, title, copy], i) => (
        <div key={at}>
          <span>{number(i)}</span>
          <div>
            <h3>{title}</h3>
            <p>{copy}</p>
            {i === 1 && <p>{ui.faces.join(" · ")}</p>}
            {i === 3 &&
              anatomy.map(([label, detail]) => (
                <p key={label}>
                  <b>{label}</b> — {detail}
                </p>
              ))}
            {i === 5 && (
              <p>
                {ui.sample}: {campaigns.map((c) => c[1]).join(" / ")}
              </p>
            )}
            {i === 6 && (
              <p>
                {ui.sample}: {ui.offer}
              </p>
            )}
            {i === 7 && <p>{ui.seed}</p>}
            {i === 9 && <Actions final />}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductExperience() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const change = useRef<(i: number) => void>(() => {});
  const [fallback, setFallback] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [selected, setSelected] = useState(0);
  const [offer, setOffer] = useState(false);

  useEffect(() => {
    const root = section.current!,
      frame = stage.current!,
      screen = canvas.current!;
    const reduced = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 490px)",
    );
    const small = matchMedia("(max-width: 800px)");
    const notes = Array.from(
      frame.querySelectorAll<HTMLElement>("[data-note]"),
    );
    const paths = Array.from(
      frame.querySelectorAll<SVGPathElement>("path[data-line]"),
    );
    const dots = Array.from(
      frame.querySelectorAll<SVGCircleElement>("circle[data-dot]"),
    );
    const face = frame.querySelector<HTMLElement>("[data-face]")!;
    const slide = frame.querySelector<HTMLElement>("[data-copy]")!;
    const phone = frame.querySelector<HTMLElement>("[data-phone]")!;
    let studio: Studio | undefined,
      raf = 0,
      visible = false,
      dead = false,
      loading = false,
      failed = false;
    let manual: number | null = null,
      design = 0,
      previous = -1,
      priorTime = 0,
      lastDesign = -1;
    const lowMemory = (navigator as Navigator & { deviceMemory?: number })
      .deviceMemory;
    function fail() {
      if (dead) return;
      failed = true;
      setFallback(true);
      studio?.dispose();
      studio = undefined;
      loading = false;
    }
    function queue() {
      if (!raf && visible && studio && !reduced.matches)
        raf = requestAnimationFrame(update);
    }
    function update(now: number) {
      raf = 0;
      if (!studio || !visible || reduced.matches) return;
      const box = root.getBoundingClientRect();
      const p =
        100 *
        clamp(
          (frame.getBoundingClientRect().top - box.top) /
            Math.max(1, box.height - frame.offsetHeight),
        );
      const current = chapters.reduce<number>(
        (index, [at], i) => (p >= at ? i : index),
        0,
      );
      if (current !== previous) {
        if (current !== 5 && current !== 6) manual = null;
        if (current !== 6) setOffer(false);
        setChapter(current);
        previous = current;
      }
      const target = manual ?? Math.round(3 * clamp((p - 58) / 8));
      if (current !== 5 || lastDesign < 0) design = target;
      else
        design +=
          (target - design) *
          (1 - Math.exp(-Math.min(48, now - priorTime) / 75));
      priorTime = now;
      if (Math.abs(design - target) < 0.002) design = target;
      else queue();
      if (lastDesign !== target) {
        lastDesign = target;
        setSelected(target);
      }
      const {
        anchors,
        focus,
        face: index,
        width,
        height,
      } = studio.render(p, design, small.matches);
      root.style.setProperty("--progress", String(p / 100));
      root.style.setProperty("--sage", String(clamp((p - 86) / 8)));
      const enter = current ? clamp((p - chapters[current][0]) / 0.86) : 1;
      const exit =
        current === 9 ? 1 : clamp((chapters[current + 1][0] - p) / 0.82);
      slide.style.opacity = String(Math.min(enter, exit));
      slide.style.transform =
        "translateY(" + ((1 - enter) * 13 - (1 - exit) * 9) + "px)";
      function line(
        i: number,
        point: number[],
        x: number,
        y: number,
        alpha: number,
      ) {
        const [a, b] = point;
        paths[i].setAttribute(
          "d",
          small.matches
            ? i === 2 && p >= 38 && p < 48
            ? `M${a} ${b} H12 V${y - 16} L${x} ${y}`
            : `M${a} ${b} L${a} ${y - 16} L${x} ${y}`
            : `M${a} ${b} L${x + (a > x ? 26 : -26)} ${y} H${x}`,
        );
        paths[i].style.strokeDashoffset = String(1 - alpha);
        dots[i].setAttribute("cx", String(a));
        dots[i].setAttribute("cy", String(b));
        dots[i].style.opacity = String(alpha);
      }
      notes.forEach((note, i) => {
        const [x, y] = positions[i];
        const order = mobileOrder.indexOf(i);
        const duration = 10 / anatomy.length;
        const start = small.matches ? 38 + order * duration : 37.9 + order * 0.82;
        const end = small.matches ? start + duration : 48.65;
        const alpha = clamp((p - start) / 0.48) * clamp((end - p) / 0.43);
        note.style.opacity = String(alpha);
        note.setAttribute("aria-hidden", String(!alpha));
        line(
          i,
          anchors[i],
          small.matches ? width / 2 : width * x,
          small.matches ? height - 2 : height * y,
          alpha,
        );
      });
      face.textContent = ui.faces[index];
      const showFace = clamp((p - 10) / 0.8) * clamp((22 - p) / 0.8);
      face.style.opacity = String(showFace);
      line(
        anatomy.length,
        focus,
        small.matches ? width / 2 : width * 0.76,
        small.matches ? height - 22 : height * 0.48,
        showFace,
      );
      phone.style.opacity = String(
        clamp((p - 68) / 1.1) * clamp((77 - p) / 1.1),
      );
      phone.style.setProperty("--scan", String(clamp((p - 69) / 3)));
      phone.dataset.recognised = String(p >= 72);
      phone.inert = p < 72 || p >= 77;
      frame.dataset.ready = "true";
    }
    function size() {
      if (studio && !reduced.matches) {
        studio.resize();
        queue();
      }
    }
    async function load() {
      if (reduced.matches || !visible || loading || studio || dead || failed)
        return;
      if (lowMemory && lowMemory <= 2) {
        fail();
        return;
      }
      loading = true;
      try {
        const { createStudio } = await import("./studio");
        if (dead || reduced.matches) return;
        studio = createStudio(screen);
        size();
      } catch {
        fail();
      } finally {
        loading = false;
      }
    }
    function capability() {
      if (reduced.matches) {
        studio?.dispose();
        studio = undefined;
        delete frame.dataset.ready;
      } else void load();
    }
    change.current = (i) => {
      manual = i;
      queue();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          void load();
          queue();
        }
      },
      { rootMargin: "800px 0px" },
    );
    const resize = new ResizeObserver(size);
    observer.observe(root);
    resize.observe(screen);
    screen.addEventListener("webglcontextlost", fail);
    reduced.addEventListener("change", capability);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("pageshow", queue);
    return () => {
      dead = true;
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      screen.removeEventListener("webglcontextlost", fail);
      reduced.removeEventListener("change", capability);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pageshow", queue);
      studio?.dispose();
    };
  }, []);

  const [, title, copy] = chapters[chapter];
  return (
    <section
      id="experience"
      ref={section}
      aria-label={ui.theme}
      className={styles.story}
      data-static={fallback}
    >
      <div className={styles.stage} ref={stage} data-chapter={chapter}>
        <div className={styles.rail}>
          <span>{number(chapter)} / 10</span>
          <b>{ui.theme}</b>
          <a
            href="#product"
            onClick={(event) => {
              const next = document.getElementById("product");
              if (next) {
                event.preventDefault();
                next.scrollIntoView({ behavior: "instant" });
                next.focus({ preventScroll: true });
              }
            }}
          >
            {ui.skip} <ArrowDown size={15} />
          </a>
        </div>
        <div className={styles.view}>
          <StillCarton />
          <canvas ref={canvas} aria-label={ui.view} />
          <svg className={styles.lines} aria-hidden="true">
            {[...anatomy, ui.faces].map(([label]) => (
              <g key={label}>
                <path
                  data-line=""
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                />
                <circle data-dot="" r="4" opacity="0" />
              </g>
            ))}
          </svg>
          <div className={styles.face} data-face="" />
          {anatomy.map(([label, detail], i) => (
            <div
              className={styles.note}
              data-note=""
              data-side={positions[i][0] < 0.5 ? "left" : "right"}
              key={label}
              style={
                {
                  "--x": positions[i][0] * 100 + "%",
                  "--y": positions[i][1] * 100 + "%",
                } as React.CSSProperties
              }
            >
              <b>{label}</b>
              <span>{detail}</span>
            </div>
          ))}
          <div
            className={styles.phone}
            data-phone=""
            aria-hidden={chapter !== 6}
          >
            <strong>sipnshow</strong>
            <div>
              <ScanLine />
              <span>{ui.scanning}</span>
            </div>
            <div>
              <span>{ui.sample}</span>
              <b>{campaigns[selected][1]}</b>
              {ui.offer}
              <button onClick={() => setOffer(!offer)}>
                {offer ? ui.redeemed : ui.action}
              </button>
            </div>
          </div>
        </div>
        <div className={styles.copy} data-copy="">
          <h2>{title}</h2>
          <p>{copy}</p>
          {chapter === 5 && (
            <>
              <div
                className={styles.options}
                aria-label={ui.sample}
                role="group"
              >
                {campaigns.map(([label], i) => (
                  <button
                    key={label}
                    onClick={() => change.current(i)}
                    aria-pressed={selected === i}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <Actions />
            </>
          )}
          {chapter === 7 && <strong>{ui.seed}</strong>}
          {chapter === 9 && <Actions final />}
        </div>
      </div>
      <Reading />
    </section>
  );
}
