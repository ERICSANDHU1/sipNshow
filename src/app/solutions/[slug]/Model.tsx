import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { type Group, SRGBColorSpace, type Texture, TextureLoader } from "three";
import { Carton } from "@/components/CartonScene";
import { StudioLights } from "@/components/Studio";

type Props = {
  edition: number;
  textures: string[];
  angle: number;
  ready: () => void;
  failed: () => void;
};

function PrintModel({ edition, textures, angle, ready, failed }: Props) {
  const group = useRef<Group>(null);
  const [maps, setMaps] = useState<Texture[]>([]);
  const { viewport, invalidate, gl } = useThree();
  const scale = Math.min(viewport.width / 2.3, viewport.height / 3.65);
  const target = -angle * Math.PI / 180;
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", failed);
    const loader = new TextureLoader();
    let remaining = textures.length;
    let disposed = false;
    const loaded = textures.map(url => loader.load(url, map => {
      map.colorSpace = SRGBColorSpace;
      if (--remaining === 0 && !disposed) setMaps(loaded);
    }, undefined, failed));
    return () => {
      disposed = true;
      canvas.removeEventListener("webglcontextlost", failed);
      loaded.forEach(map => map.dispose());
    };
  }, [textures, failed, gl]);
  useEffect(() => {
    if (maps.length) ready();
  }, [maps, ready]);
  useEffect(() => invalidate(), [target, invalidate]);
  useFrame((_, delta) => {
    if (!group.current) return;
    const diff = target - group.current.rotation.y;
    if (Math.abs(diff) < 0.001 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      group.current.rotation.y = target;
    } else {
      group.current.rotation.y += diff * (1 - Math.exp(-14 * Math.min(delta, 0.05)));
      invalidate();
    }
  });
  if (!maps.length) return null;
  return <group position-y={-0.27 * scale} scale={scale} rotation-x={0.13}>
    <group ref={group}>
      <Carton index={edition} face={0} print={maps[0]}/>
      {/* The shared model has one custom face. Fit the second print just above its side. */}
      <mesh rotation-y={Math.PI/2} position-x={0.504}>
        <planeGeometry args={[0.984, 2.48]}/>
        <meshStandardMaterial map={maps[1]} roughness={0.7}/>
      </mesh>
    </group>
  </group>;
}

export default function Model(props: Props) {
  return <Canvas flat frameloop="demand" dpr={[1, 1.5]} orthographic
    camera={{ position: [0, 0, 10], zoom: 100 }} gl={{ antialias: true, alpha: true }}>
    <StudioLights/>
    <PrintModel {...props}/>
  </Canvas>;
}
