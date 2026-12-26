"use client";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Rotate3D } from "lucide-react";
import { views } from "@/data/pages";
import { sceneLoading } from "@/data/site";
import dynamic from "next/dynamic";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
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

export default function Showcase({ children, standalone = false }: { children: ReactNode; standalone?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const motion = useRef({ view: 0, turn: 0, recede: 0, reduced: false });
  const drag = useRef<number | null>(null);
  const [mode, setMode] = useState<"loading" | "scene" | "fallback">(
    "loading",
  );
  const [story, setStory] = useState(0);

  const [view, setView] = useState(0);
  function select(index: number) {
    const next = (index + views.length) % views.length;
    motion.current.view = next;
    motion.current.turn = 0;
    setView(next);
    stage.current?.dispatchEvent(new Event("pose"));
  }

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
        active && !standalone && !media.matches
          ? Math.min(0, window.innerHeight - el.firstElementChild!.clientHeight)
          : 0;
      el.style.setProperty("--pin", offset + "px");
      const top = el.getBoundingClientRect().top - offset;
      const p =
        standalone || media.matches || !active || distance <= 0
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
  }, [active, standalone]);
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
          {mode === "fallback" && (
            <div className="photo-proof">
              <Image src="/photo8.jpeg" fill unoptimized alt="SipNShow carton prototypes" />
            </div>
          )}
          {active && (
            <div className="view-controls">
              <div>
                <button aria-label="Previous view" onClick={() => select(view - 1)}><ArrowLeft /></button>
                <Rotate3D size={16} /> 3D concepts · Drag
                <button aria-label="Next view" onClick={() => select(view + 1)}><ArrowRight /></button>
              </div>
              <div>
                {views.map(([label], i) => (
                  <button key={label} aria-pressed={view === i} onClick={() => select(i)}>{label}</button>
                ))}
              </div>
              <span aria-live="polite" className={!standalone && !view ? "sr-only" : undefined}>{views[view][1]}</span>
            </div>
          )}
          <div className="intro-copy">{children}</div>
        </div>
        {!standalone && <Layers progress={story} active={active} />}
      </div>
    </div>
  );
}
