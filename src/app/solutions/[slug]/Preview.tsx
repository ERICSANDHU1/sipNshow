"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Rotate3D } from "lucide-react";
import { SceneBoundary } from "@/components/Showcase";
import styles from "./industry.module.css";

const Model = dynamic(() => import("./Model"), { ssr: false });

type Props = {
  edition: number;
  labels: readonly string[];
  descriptions: string[];
  children: ReactNode;
};

export default function Preview({ edition, labels, descriptions, children }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const [textures, setTextures] = useState<string[]>([]);
  const [mode, setMode] = useState<"poster" | "ready" | "fallback">("poster");
  const [angle, setAngle] = useState(18);
  const face = angle > 45 ? 1 : 0;
  const ready = useCallback(() => setMode("ready"), []);
  const failed = useCallback(() => setMode("fallback"), []);

  useEffect(() => {
    const el = stage.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const serializer = new XMLSerializer();
      const urls = ["front", "side"].map(panel => {
        const svg = el.querySelector(`svg[data-panel="${panel}"]`)!.cloneNode(true) as SVGElement;
        svg.setAttribute("width", "512");
        svg.setAttribute("height", "1280");
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(serializer.serializeToString(svg));
      });
      setTextures(urls);
    }, { rootMargin: "350px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function select(index: number) {
    setAngle(index ? 84 : 10);
  }

  return <>
    <div className={styles.viewer} ref={stage} data-face={face} data-ready={mode === "ready"}
      role="img" aria-label={labels[face] + " panel of the 500 ml carton concept"}
      onPointerDown={event => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, angle };
      }}
      onPointerMove={event => {
        if (!drag.current) return;
        const next = drag.current.angle + (drag.current.x - event.clientX) * 0.6;
        setAngle(Math.min(90, Math.max(0, next)));
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <div className={styles.poster}>{children}</div>
      {textures.length > 0 && mode !== "fallback" && (
        <SceneBoundary failed={failed}>
          <Model {...{ edition, textures, angle, ready, failed }}/>
        </SceneBoundary>
      )}
    </div>
    <div className={styles.panelCopy}>
      <small><Rotate3D aria-hidden size={22}/>500 ml · Interactive concept</small>
      <h2>Explore the print.</h2>
      <div className={styles.switcher} role="group" aria-label="View carton panel">
        {labels.map((label, index) =>
          <button key={label} type="button" aria-pressed={index === face} onClick={() => select(index)}>
            {label}
          </button>
        )}
      </div>
      <p aria-live="polite">{descriptions[face]}</p>
    </div>
  </>;
}
