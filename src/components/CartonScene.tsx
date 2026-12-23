"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import {
  CylinderGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  MathUtils,
  type Group,
} from "three";
import { Contact, StudioLights } from "./Studio";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { type Texture } from "three";
import { detailArt, editions, printPanel } from "./cartonArt";

export type Motion = {
  turn: number;
  progress: number;
  recede: number;
  reduced: boolean;
};
type Props = {
  motion: RefObject<Motion>;
  ready: () => void;
  failed: () => void;
};
const half = 1.25;
const slope = Math.atan2(0.42, 0.5);
const ease = (value: number) => MathUtils.smoothstep(value, 0, 1);

function foldedEnd() {
  const g = new BufferGeometry();
  // The lateral gusset creases inward between the two roof slopes.
  const a = [0, 0, -0.5],
    b = [0, 0, 0.5],
    peak = [0, 0.42, 0],
    fold = [-0.26, 0.32, 0];
  g.setAttribute(
    "position",
    new Float32BufferAttribute(
      [...a, ...b, ...fold, ...a, ...fold, ...peak, ...b, ...peak, ...fold],
      3,
    ),
  );
  g.computeVertexNormals();
  return g;
}
function ribbedCap() {
  const geo = new CylinderGeometry(0.209, 0.21, 0.15, 128);
  const points = geo.getAttribute("position");
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      z = points.getZ(i);
    const factor = 1 + 0.022 * Math.cos(64 * Math.atan2(x, z));
    points.setXYZ(i, x * factor, points.getY(i), z * factor);
  }
  geo.computeVertexNormals();
  return geo;
}

function Detail({ kind }: { kind: "seed" | "code" }) {
  const map = useMemo(() => detailArt(kind), [kind]);
  useEffect(() => () => map.dispose(), [map]);
  const seed = kind === "seed";
  const width = seed ? 0.92 : 0.46;
  const height = seed ? 1.15 : 0.46;
  return (
    <group name={kind}>
      <mesh>
        <boxGeometry args={[width, height, 0.025]} />
        <meshStandardMaterial color={seed ? "#93ceff" : "#fafafa"} />
      </mesh>
      {[0, Math.PI].map((angle) => (
        <group key={angle} rotation-y={angle}>
          <mesh position-z={0.014}>
            <planeGeometry args={[width, height]} />
            <meshStandardMaterial map={map} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Carton({
  index,
  print,
  face,
}: {
  index: number;
  print?: Texture;
  face?: number;
}) {
  const color = editions[index][0];
  const [front, side] = useMemo(
    () => [printPanel(index, false), printPanel(index, true)],
    [index],
  );
  const body = useMemo(() => new RoundedBoxGeometry(1, 2.5, 1, 3, 0.019), []);
  const cap = useMemo(() => ribbedCap(), []);
  const end = useMemo(() => foldedEnd(), []);
  useEffect(
    () => () => {
      front.dispose();
      side.dispose();
      end.dispose();
      cap.dispose();
      body.dispose();
    },
    [front, side, end, cap, body],
  );
  return (
    <>
      <Contact />
      <mesh geometry={body}>
        <meshStandardMaterial color={color} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation-y={(i * Math.PI) / 2}>
          <group name={"panel" + i} position-z={0.501}>
            <mesh>
              <planeGeometry args={[0.982, 2.476]} />
              <meshStandardMaterial
                map={i === face && print ? print : i % 2 ? side : front}
                roughness={0.7}
                side={2}
              />
            </mesh>
            {index === 3 && i === 1 && i !== face && (
              <group position={[0, -0.69, 0.018]}>
                <Detail kind="code" />
              </group>
            )}
          </group>
        </group>
      ))}
      {index === 3 && <Detail kind="seed" />}
      <group name="roof">
        {[0, Math.PI].map((angle) => (
          <group key={angle} position-y={half} rotation-y={angle}>
            <mesh position={[0, 0.21, 0.25]} rotation-x={slope}>
              <boxGeometry args={[1.006, 0.014, 0.655]} />
              <meshStandardMaterial color={color} />
            </mesh>
            <mesh geometry={end} position-x={0.5}>
              <meshStandardMaterial side={2} color={color} />
            </mesh>
          </group>
        ))}
        <mesh position-y={1.744}>
          <boxGeometry args={[1, 0.16, 0.029]} />
          <meshStandardMaterial color={color} />
        </mesh>
        {[1.695, 1.718, 1.741, 1.764, 1.787].map((y) => (
          <mesh key={y} position-y={y}>
            <boxGeometry args={[1, 0.006, 0.034]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
        ))}
        <mesh position-y={1.804}>
          <boxGeometry args={[1.002, 0.014, 0.034]} />
          <meshStandardMaterial color={color} />
        </mesh>
        <group position={[0, 1.46, 0.25]} rotation-x={Math.PI / 2 - slope}>
          <Contact cap />
          <mesh position-y={0.028}>
            <cylinderGeometry args={[0.224, 0.24, 0.056, 40]} />
            <meshStandardMaterial color="#dddcd7" />
          </mesh>
          <mesh position-y={0.098}>
            <cylinderGeometry args={[0.162, 0.17, 0.11, 40, 1, true]} />
            <meshStandardMaterial side={2} color="#dadbd2" />
          </mesh>
          <mesh position-y={0.059} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.162, 40]} />
            <meshStandardMaterial color="#353e40" />
          </mesh>
          {[0.089, 0.137].map((y) => (
            <mesh key={y} position-y={y} rotation-x={Math.PI / 2}>
              <torusGeometry args={[0.164, 0.012, 6, 40]} />
              <meshStandardMaterial color="#faf9f5" />
            </mesh>
          ))}
          <group name="lid">
            <mesh position-y={0.135} geometry={cap}>
              <meshStandardMaterial color="#f7f7f4" />
            </mesh>
            <mesh position-y={0.219} rotation-x={Math.PI / 2}>
              <torusGeometry args={[0.171, 0.006, 6, 56]} />
              <meshStandardMaterial color="#d5d6d1" />
            </mesh>
            <mesh position-y={0.211}>
              <cylinderGeometry args={[0.198, 0.207, 0.012, 56]} />
              <meshStandardMaterial color="#f8f8f5" />
            </mesh>
          </group>
        </group>
      </group>
    </>
  );
}

function Lineup({ motion, ready, failed }: Props) {
  const root = useRef<Group>(null);
  const { invalidate, gl } = useThree();
  const pose = useRef({ progress: 0, turn: 0, start: -1 });
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", failed);

    const refresh = () => invalidate();

    const stage = canvas.closest(".showcase");
    stage?.addEventListener("pose", refresh);
    return () => {
      stage?.removeEventListener("pose", refresh);
      canvas.removeEventListener("webglcontextlost", failed);
    };
  }, [failed, gl, invalidate]);
  useFrame(({ viewport, clock }, delta) => {
    const current = pose.current;
    if (current.start < 0) {
      current.start = clock.elapsedTime;
      ready();
    }
    const target = motion.current;
    const t = target.reduced
      ? 1
      : Math.min(1, (clock.elapsedTime - current.start) / 1.25);
    const blend = target.reduced ? 1 : 1 - Math.exp(-12 * Math.min(delta, 0.1));
    current.turn += (target.turn - current.turn) * blend;
    current.progress += (target.progress - current.progress) * blend;
    const phase = current.progress;
    const p = Math.min(1, phase / 0.38);
    const roof = ease((phase - 0.38) / 0.15);
    const panel = ease((phase - 0.53) / 0.16);
    const code = ease((phase - 0.69) / 0.15);
    const seed = ease((phase - 0.84) / 0.16);
    const spread = ease((phase - 0.31) / 0.23);
    const fan = ease(p / 0.69),
      zoom = ease((p - 0.23) / 0.63);
    const compact = viewport.width / viewport.height < 1.95;
    const unit = Math.min(
      viewport.width / (compact ? 5.7 : 8.1),
      viewport.height / 3.64,
    );
    root.current!.children.forEach((item, i) => {
      const j = i - 3,
        d = Math.abs(j);
      item.visible = !compact || d < 3;
      const intro = 1 - ease((t - d * 0.058) / 0.81);
      const center = d === 0;
      const scale = unit * (1 - 0.078 * d);
      const baseSize = center
        ? MathUtils.lerp(
            unit,
            Math.min(viewport.height / 4.12, viewport.width / 2.6),
            zoom,
          )
        : scale * (1 - 0.49 * fan);
      const explodedSize = Math.min(
        viewport.height / 4.94,
        viewport.width / 6.55,
      );
      const size = center
        ? MathUtils.lerp(baseSize, explodedSize, roof)
        : baseSize;
      item.scale.setScalar(size);
      item.position.set(
        j * unit * (1.06 - 0.035 * d + fan * 0.62) +
          Math.sign(j) * spread * viewport.width * 0.65,
        -size * (0.285 + 0.08 * zoom + 0.29 * roof) -
          unit * (0.083 * d + intro * 0.4) +
          (!center ? Math.sin(j * 3.7) * fan * unit * 0.62 : 0),
        -d * unit,
      );
      item.rotation.set(
        0.105 + 0.06 * zoom + intro * 0.23,
        -0.24 +
          j * 0.165 +
          intro * 0.95 +
          current.turn +
          (center ? Math.PI * 2 * zoom : j * fan * 2.25),
        -j * (0.018 + fan * 0.19),
      );
      const exit = target.recede;
      if (exit > 0) {
        const drift = ease(exit);
        item.position.x = MathUtils.lerp(
          item.position.x,
          (j * viewport.width) / (compact ? 4.7 : 6.7),
          drift,
        );
        item.position.y += Math.sin(i * 2.6) * unit * drift * 0.23;
        item.rotation.y += exit * (i % 2 ? 4 : -3);
        item.rotation.z += Math.sin(i) * exit * 0.32;
        item.scale.multiplyScalar(1 - drift);
      }
      const lid = item.getObjectByName("lid")!;
      lid.position.y = center ? 0.52 * ease((p - 0.73) / 0.27) : 0;
      lid.position.x = -lid.position.y * 0.72;
      lid.rotation.y = lid.position.y * 14;
      if (center) {
        item.getObjectByName("roof")!.position.y = 0.54 * roof;
        const ad = item.getObjectByName("panel1")!;
        ad.position.z = 0.501 + 1.04 * panel;
        ad.rotation.y = -1.24 * panel;
        const badge = ad.getObjectByName("code")!;
        badge.position.set(1.12 * code, 0.35 * code, 0.27 * code);
        badge.scale.setScalar(1 + 0.72 * code);
        badge.rotation.y = -0.28 * code;
        const packet = item.getObjectByName("seed")!;
        packet.visible = seed > 0.001;
        packet.position.set(
          -1.65 * seed,
          -0.77 + 0.82 * seed,
          -0.55 + 0.58 * seed,
        );
        packet.rotation.set(0, 0.38 * seed, 0.16 * seed);
      }
    });
    if (
      t < 1 ||
      Math.abs(target.turn - current.turn) > 0.0001 ||
      Math.abs(target.progress - current.progress) > 0.0001
    )
      invalidate();
  });
  return (
    <group ref={root}>
      {editions.map((e, i) => (
        <group key={e[3]}>
          <Carton index={i} />
        </group>
      ))}
    </group>
  );
}

export default function CartonScene(props: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 25], zoom: 85, near: 0.1, far: 100 }}
      dpr={[1, 1.75]}
      frameloop="demand"
      gl={{ alpha: true, antialias: true }}
      flat
    >
      <StudioLights />
      <Lineup {...props} />
    </Canvas>
  );
}
