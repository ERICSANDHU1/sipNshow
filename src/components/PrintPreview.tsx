"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { type Group } from "three";
import { Carton } from "./CartonScene";
import { StudioLights } from "./Studio";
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
  const scale = Math.min(viewport.width / 2.1, viewport.height / 3.82);
  const target = ((angle - face * 90 - 19) * Math.PI) / 180;
  const reduced = useMemo(
    () => window.matchMedia("(prefers-reduced-motion: reduce)"),
    [],
  );
  useFrame((_, delta) => {
    const rotation = ref.current!.rotation;
    const diff = target - rotation.y;
    rotation.y +=
      diff * (reduced.matches ? 1 : 1 - Math.exp(-16 * Math.min(delta, 0.08)));
    if (Math.abs(diff) > 0.001) invalidate();
  });
  return (
    <group rotation-x={0.16} position-y={-0.27 * scale}>
      <group scale={scale} ref={ref}>
        <Carton index={3} face={face} print={map} />
      </group>
    </group>
  );
}
export default function PrintPreview(props: Props) {
  return (
    <Canvas
      orthographic
      flat
      dpr={[1, 2]}
      camera={{ position: [0, 0, 20], zoom: 90 }}
      frameloop="demand"
      gl={{ alpha: true, antialias: true }}
    >
      <StudioLights />
      <Proof {...props} />
    </Canvas>
  );
}
