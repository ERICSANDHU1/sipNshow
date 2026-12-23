"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { StudioLights } from "./Studio";
import { Carton } from "./CartonScene";
import { SceneBoundary } from "./Showcase";
import { useEffect } from "react";

type Props = { progress: number; art: number; failed: () => void };
function Display({ progress, art, failed }: Props) {
  const { viewport, gl } = useThree();
  useEffect(() => {
    const el = gl.domElement;
    el.addEventListener("webglcontextlost", failed);
    return () => el.removeEventListener("webglcontextlost", failed);
  }, [gl, failed]);
  const { width: w, height: h } = viewport;
  const phase = progress * 5;
  const size = phase < 1;
  const t = phase % 1;
  const fly =
    progress === 1
      ? 0
      : Math.max(0, 1 - t * 6) ** 2 -
        (phase < 4 ? Math.max(0, t * 6 - 5) ** 2 : 0);
  const unit = Math.min(h / 4.1, w / 2.7);
  return (
    <group>
      {[0, 1, 2, 3, 4].map((i) => {
        if (!size && i > 1) return null;
        const scale = size
          ? Math.min(w / 6, h / 3.4) * (0.69 + i * 0.07)
          : unit * (i ? 0.43 : 1);
        const x = size ? (i - 2) * w * 0.19 : i ? -unit * 0.93 : unit * 0.16;
        const y = size
          ? -h * 0.47 +
            scale * 1.23 -
            h *
              (Math.max(0, 1 - t * 2 + i * 0.11) ** 2 +
                Math.max(0, t * 6 - 5) ** 2)
          : h * fly * (i ? -1 : 1) - scale * 0.28 - (i ? h * 0.165 : 0);
        return (
          <group
            key={i}
            position={[x, y, -i * 2]}
            scale={scale}
            rotation={[
              0.13,
              (size ? -0.4 : 0.44 - t * 1.22) + i * 0.11,
              fly * 0.18,
            ]}
          >
            <Carton index={size ? [0, 1, 3, 4, 5][i] : art} />
          </group>
        );
      })}
    </group>
  );
}
export default function StoryModels(props: Props) {
  return (
    <SceneBoundary failed={props.failed}>
      <Canvas
        flat
        orthographic
        camera={{ position: [0, 0, 25], zoom: 80 }}
        dpr={[1, 1.6]}
        frameloop="demand"
        gl={{ alpha: true, antialias: true }}
      >
        <StudioLights />
        <Display {...props} />
      </Canvas>
    </SceneBoundary>
  );
}
