import { useMemo, useEffect } from "react";
import { CanvasTexture } from "three";

export function StudioLights() {
  return (
    <>
      <hemisphereLight intensity={1.22} color="#f6fbff" groundColor="#c7b8af" />
      <directionalLight
        position={[-4, 5, 6]}
        color="#fff6e9"
        intensity={2.65}
      />
      <directionalLight position={[4, 2, -3]} intensity={1.4} color="#e7faff" />
      <directionalLight position={[2, 0, 5]} intensity={0.48} />
    </>
  );
}

function softShade() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "#000");
  grad.addColorStop(0.35, "rgba(0,0,0,.76)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

export function Contact({ cap = false }: { cap?: boolean }) {
  const map = useMemo(() => softShade(), []);
  useEffect(() => () => map.dispose(), [map]);
  return (
    <mesh
      rotation-x={-Math.PI / 2}
      position={cap ? [0.025, 0.013, -0.018] : [0.08, -1.262, 0]}
    >
      <planeGeometry args={cap ? [0.67, 0.64] : [2.25, 1.84]} />
      <meshBasicMaterial
        map={map}
        transparent
        opacity={cap ? 0.58 : 0.62}
        depthWrite={false}
      />
    </mesh>
  );
}
