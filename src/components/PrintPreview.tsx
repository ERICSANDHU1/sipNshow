"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { type Group } from "three";
import { Carton } from "./CartonScene";
import { printPanel } from "./cartonArt";

type Props = {
  line: string;
  colour: string;
  logo: string;
  face: number;
  angle: number;
  failed: () => void;
};
function Proof({ line, colour, logo, face, angle, failed }: Props) {
  const ref = useRef<Group>(null);
  const tilt = useRef({ x: 0, y: 0 });
  const { viewport, invalidate, gl } = useThree();
  const [loaded, setLoaded] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    if (!logo) return;
    const image = new Image();
    image.onload = () => setLoaded(image);
    image.onerror = failed;
    image.src = logo;
    return () => {
      image.onload = null;
      image.onerror = null;
    };
  }, [logo, failed]);
  useEffect(() => {
    const el = gl.domElement;
    el.addEventListener("webglcontextlost", failed);
    return () => el.removeEventListener("webglcontextlost", failed);
  }, [failed, gl]);
  const image = loaded && loaded.src === logo ? loaded : null;
  const map = useMemo(
    () => printPanel(3, false, { line, colour, image }),
    [line, colour, image],
  );
  useEffect(() => () => map.dispose(), [map]);
  const scale = Math.min(viewport.width / 2.25, viewport.height / 3.86);
  const target = ((angle - face * 90 - 21) * Math.PI) / 180;
  const reduced = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)"),
    [],
  );
  useEffect(() => {
    const el = gl.domElement;
    function settle() {
      tilt.current.x = tilt.current.y = 0;
      invalidate();
    }
    function move(event: PointerEvent) {
      if (event.buttons || event.pointerType === "touch" || reduced.matches) return;
      const rect = el.getBoundingClientRect();
      tilt.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 1.15;
      tilt.current.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.24;
      invalidate();
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", settle);
    el.addEventListener("pointerdown", settle);
    reduced.addEventListener("change", settle);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", settle);
      el.removeEventListener("pointerdown", settle);
      reduced.removeEventListener("change", settle);
    };
  }, [gl, invalidate, reduced]);
  // A slider change only updates the rotation target, not a Three.js prop.
  useEffect(() => invalidate(), [target, invalidate]);
  useFrame((_, delta) => {
    const rotation = ref.current!.rotation;
    const yaw = target + tilt.current.x - rotation.y;
    const diff = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    const pitch = 0.17 + tilt.current.y - rotation.x;
    const blend = reduced.matches ? 1 : 1 - Math.exp(-13 * Math.min(delta, 0.05));
    rotation.y += diff * blend;
    rotation.x += pitch * blend;
    if (!reduced.matches && Math.max(Math.abs(diff), Math.abs(pitch)) > 0.0005) invalidate();
  });
  return (
    <group position-y={-0.27 * scale}>
      <group scale={scale} ref={ref}>
        <Carton index={3} face={face} print={map} />
      </group>
    </group>
  );
}
export default function PrintPreview(props: Props) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      camera={{ position: [0, 0, 12], fov: 21 }}
      frameloop="demand"
      gl={{ alpha: true, antialias: true }}
    >
      <hemisphereLight intensity={1.48} color="#f6fbff" groundColor="#d8d2cb" />
      <directionalLight position={[-4, 6, 5]} intensity={2.05} color="#fff9ee" />
      <directionalLight position={[3, 3, -4]} intensity={1.7} color="#d5ecff" />
      <directionalLight position={[2, 0, 5]} intensity={0.62} />
      <Proof {...props} />
    </Canvas>
  );
}
