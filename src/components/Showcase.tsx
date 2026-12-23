"use client";
import { sceneLoading, tour } from "@/data/site";
import dynamic from "next/dynamic";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, Rotate3D } from "lucide-react";
import { Layers } from "./Story";
const Scene = dynamic(() => import("./CartonScene"), { ssr: false });
export class SceneBoundary extends Component<{
  children: ReactNode;
  failed: () => void;
}> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  componentDidCatch() {
    this.props.failed();
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}

export default function Showcase({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const motion = useRef({ turn: 0, progress: 0, recede: 0, reduced: false });
  const drag = useRef<number | null>(null);
  const [mode, setMode] = useState<"loading" | "scene" | "fallback">(
    "loading",
  );
  const [story, setStory] = useState(0);
  const [part, setPart] = useState(0);

  const ready = useCallback(() => setMode("scene"), []);
  const failed = useCallback(() => setMode("fallback"), []);
  const active = mode === "scene";
  useEffect(() => {
    const el = stage.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      motion.current.reduced = media.matches;
      const distance = el.offsetHeight - el.firstElementChild!.clientHeight;
      const offset =
        active && !media.matches
          ? Math.min(0, window.innerHeight - el.firstElementChild!.clientHeight)
          : 0;
      el.style.setProperty("--pin", offset + "px");
      const top = el.getBoundingClientRect().top - offset;
      const p =
        media.matches || !active || distance <= 0
          ? 0
          : Math.max(0, Math.min(1, -top / distance));
      setStory(p);
      const recede = Math.min(1, p / 0.26);
      if (recede === motion.current.recede) return;
      motion.current.recede = recede;
      el.dispatchEvent(new Event("pose"));
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    media.addEventListener("change", update);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      window.removeEventListener("scroll", update);
    };
  }, [active]);
  function inspect(index: number) {
    const el = stage.current!;
    const progress = tour[index].at;
    motion.current.turn = 0;
    motion.current.progress = progress;
    setPart(index);
    el.dispatchEvent(new Event("pose"));
  }
  function rotate(amount: number) {
    motion.current.turn += amount;
    stage.current?.dispatchEvent(new Event("pose"));
  }
  return (
    <div ref={stage} className={"showcase " + mode}>
      <div
        className="pinned"
        data-story={story > 0.015 && story < 1 ? "playing" : "rest"}
      >
        <div
          className="showroom"
          inert={story > 0.12}
          style={
            {
              "--fade": Math.max(0, 1 - story * 11),
              "--drop": Math.min(1, story * 7),
            } as React.CSSProperties
          }
        >
          <div
            className="turntable"
            role={active ? "group" : undefined}
            aria-label={active ? "SipNShow concept cartons. Drag or use the left and right arrow keys to rotate." : undefined}
            tabIndex={active ? 0 : undefined}
            onKeyDown={(e) => {
              if (active && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
                e.preventDefault();
                rotate(e.key === "ArrowLeft" ? -Math.PI / 2 : Math.PI / 2);
              }
            }}
            onPointerDown={(e) => {
              if (active) {
                drag.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
            }}
            onPointerUp={() => (drag.current = null)}
            onLostPointerCapture={() => (drag.current = null)}
            onPointerMove={(e) => {
              if (drag.current !== null) {
                rotate((e.clientX - drag.current) * 0.014);
                drag.current = e.clientX;
              }
            }}
          >
            {mode === "loading" && <span role="status">{sceneLoading}</span>}
            {mode !== "fallback" && (
              <div className="models" aria-hidden="true">
                <SceneBoundary failed={failed}>
                  <Scene motion={motion} ready={ready} failed={failed} />
                </SceneBoundary>
              </div>
            )}
          </div>
          <div className="scene-tools">
            {active && (
              <>
                <button
                  aria-label="Rotate left"
                  onClick={() => rotate(-Math.PI / 2)}
                >
                  <ArrowLeft size={18} />
                </button>
                <span>
                  <Rotate3D size={18} /> 3D concepts · Drag
                </span>
                <button
                  aria-label="Rotate right"
                  onClick={() => rotate(Math.PI / 2)}
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}
          </div>
          {active && (
            <div className="tour" role="group" aria-label="Explore the carton">
              {tour.map(({ name }, i) => (
                <button
                  key={name}
                  aria-pressed={part === i}
                  onClick={() => inspect(i)}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          {active && part > 0 ? (
            <div className="detail-copy" aria-live="polite">
              <small>0{part} / 05 · Concept breakdown</small>
              <p>{tour[part].text}</p>
              <a href="#prototype">View prototype ↓</a>
              <a href="#quote">Get a quote ↗</a>
            </div>
          ) : (
            <div className="intro-copy">{children}</div>
          )}
        </div>
        <Layers progress={story} active={active} />
      </div>
    </div>
  );
}
