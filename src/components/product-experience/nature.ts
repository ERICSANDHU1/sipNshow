import * as T from "three";
import { board, group, mesh } from "./carton";

const smooth = T.MathUtils.smoothstep;
export function nature(parent: T.Group, compact: boolean) {
  const garden = group(parent, "Germination", 0.85, -1.38, 0);
  const soil = board("#563725");
  mesh(garden, new T.SphereGeometry(0.74, 32, 16), soil).scale.set(
    1,
    0.19,
    0.79,
  );
  const count = compact ? 210 : 620;
  const grit = new T.InstancedMesh(
    new T.DodecahedronGeometry(0.045),
    soil,
    count,
  );
  const dummy = new T.Object3D();
  const rand = (i: number) => Math.abs(Math.sin(i * 234.32) % 1);
  for (let i = 0; i < count; i++) {
    const angle = i * 2.4,
      r = Math.sqrt(i / count);
    dummy.position.set(
      0.74 * r * Math.cos(angle),
      0.125 * Math.sqrt(1 - r * r),
      0.57 * r * Math.sin(angle),
    );
    dummy.scale.setScalar(0.35 + rand(i));
    dummy.rotation.set(i, i * 0.15, i * 0.71);
    dummy.updateMatrix();
    grit.setMatrixAt(i, dummy.matrix);
    grit.setColorAt(i, new T.Color().setScalar(0.4 + rand(i + 2) * 1.45));
  }
  garden.add(grit);
  const sprout = group(garden, "Shoot", 0, 0.12);
  const stem = new T.CatmullRomCurve3([
    new T.Vector3(),
    new T.Vector3(-0.065, 0.31, 0.02),
    new T.Vector3(0.04, 0.74, 0),
    new T.Vector3(0, 1, 0),
  ]);
  mesh(sprout, new T.TubeGeometry(stem, 24, 0.022, 8), board("#61933c"));
  const leaves = [-1, 1].map((sign, i) => {
    const hinge = group(sprout, "Leaf", 0, 0.98);
    const blade = new T.PlaneGeometry(1, 1, 20, 8);
    const pos = blade.attributes.position;
    for (let j = 0; j < pos.count; j++) {
      const u = pos.getX(j) + 0.5,
        v = pos.getY(j),
        bell = Math.sin(u * Math.PI);
      pos.setXYZ(
        j,
        sign * u * 0.68,
        0.2 * bell + 0.13 * u - 0.14 * Math.abs(v) * bell,
        v * 0.49 * bell,
      );
    }
    blade.computeVertexNormals();
    mesh(hinge, blade, board(i ? "#549634" : "#3b802e"));
    const vein = new T.CatmullRomCurve3(
      Array.from({ length: 14 }, (_, j) => {
        const u = j / 13;
        return new T.Vector3(
          sign * u * 0.665,
          0.2 * Math.sin(u * Math.PI) + 0.13 * u + 0.003,
          0,
        );
      }),
    );
    mesh(hinge, new T.TubeGeometry(vein, 18, 0.006, 5), board("#a2c7b6"));
    return hinge;
  });
  const seed = mesh(
    parent,
    new T.SphereGeometry(0.064, 16, 10),
    board("#99572b"),
  );
  seed.scale.x = 0.65;
  const water = new T.MeshPhysicalMaterial({
    color: "#ecfbff",
    transparent: true,
    opacity: 0.83,
    roughness: 0.045,
    ior: 1.333,
    transmission: compact ? 0 : 0.84,
    clearcoat: 1,
    envMapIntensity: 1.38,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
  });
  // Reflected softboxes and dark studio flags give clear water contrast against ivory.
  water.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      vec3 eye = normalize(vViewPosition);
      vec3 ray = reflect(-eye, normal);
      float rim = pow(1.0 - abs(dot(normal,eye)), 2.0);
      float strip = abs(ray.x + .24*ray.y);
      float highlight = 1.0 - smoothstep(.012,.105,abs(strip-.72));
      float flag = 1.0 - smoothstep(.02,.21,abs(strip-.89));
      outgoingLight = mix(outgoingLight,vec3(.085,.18,.19),.39*flag+.42*rim);
      outgoingLight += vec3(.84,.95,1.) * highlight * .84;
      #include <opaque_fragment>
    `,
    );
  };
  const rows = compact ? 54 : 92,
    segments = compact ? 14 : 24;
  const tube = new T.PlaneGeometry(1, 1, segments, rows);
  const stream = mesh(parent, tube, water);
  stream.frustumCulled = false;
  const drop = new T.SphereGeometry(0.041, 12, 8);
  const drops = Array.from({ length: 9 }, () => mesh(parent, drop, water));
  const point = new T.Vector3();
  const origin = new T.Vector3();
  return (p: number, mouth: T.Object3D, pouch: T.Object3D) => {
    const grow = smooth(p, 92, 96.6);
    garden.visible = p > 87;
    garden.scale.setScalar(smooth(p, 87, 89.7));
    sprout.visible = grow > 0;
    sprout.scale.set(0.4 + 0.6 * grow, grow * 1.24, 0.4 + 0.6 * grow);
    leaves.forEach((leaf, i) => {
      const open = smooth(p, 93.3 + i * 0.36, 96.4 + i * 0.25);
      leaf.rotation.set(
        0.56,
        -0.25 + i * 0.46,
        (i ? 1 : -1) * (1 - open) * 1.12,
      );
      leaf.scale.setScalar(0.015 + open * (i ? 0.91 : 1));
    });
    seed.visible = p > 89 && p < 92;
    if (seed.visible) {
      pouch.getWorldPosition(origin);
      parent.worldToLocal(origin);
      seed.position
        .copy(origin)
        .lerp(point.set(0.85, -1.32, 0.06), smooth(p, 89, 91.6));
      seed.rotation.z = p * 3;
    }
    const pouring = p > 80.42 && p < 84.04;
    stream.visible = pouring;
    mouth.getWorldPosition(origin);
    parent.worldToLocal(origin);
    const start = smooth(p, 83.16, 84.04),
      end = smooth(p, 80.42, 81.51);
    function flow(t: number) {
      return point.set(
        origin.x + 1.32 * t + 0.015 * t * Math.sin(35 * t - p * 10),
        origin.y - 0.92 * t - 3.65 * t * t,
        origin.z + 0.69 * t,
      );
    }
    if (pouring) {
      const pos = tube.attributes.position;
      for (let j = 0; j <= rows; j++) {
        const t = T.MathUtils.lerp(start, end, j / rows);
        flow(t);
        const r =
          (0.099 / Math.sqrt(1 + 4.4 * t)) * Math.min(1, (end - start) * 6);
        const a = Math.atan2(1.32, 0.92 + 7.3 * t);
        for (let i = 0; i <= segments; i++) {
          const theta = (i * 2 * Math.PI) / segments;
          const radius =
            r *
            (1 +
              0.064 * Math.sin(32 * t - p * 13 + theta * 2) +
              0.038 * Math.cos(51 * t - p * 15 - theta * 3));
          const shift = radius * Math.cos(theta);
          pos.setXYZ(
            j * (segments + 1) + i,
            point.x + shift * Math.cos(a),
            point.y + shift * Math.sin(a),
            point.z + radius * Math.sin(theta),
          );
        }
      }
      pos.needsUpdate = true;
      tube.computeVertexNormals();
    }
    drops.forEach((d, i) => {
      const t = ((p - 80) * 0.73 + i * 0.29) % 1;
      const rain = p > 90.9 && p < 93.3;
      d.visible = rain || (pouring && t > start && t < end && t > 0.19);
      if (rain) {
        const f = (p - 90.9 - i * 0.105) / 1.5;
        d.visible = f > 0 && f < 1;
        d.position.set(
          0.85 + 0.23 * Math.sin(i * 7),
          0.24 - 1.51 * f * f,
          0.08,
        );
      } else if (d.visible) {
        d.position.copy(flow(t));
        d.position.x += 0.25 * Math.sin(i * 76) * t;
        d.position.z += 0.1;
      }
      d.rotation.z = rain ? 0 : Math.atan2(1.32, 0.92 + 7.3 * t);
      d.scale.set(0.36 + 0.21 * rand(i), 0.57 + 0.52 * rand(i), 0.43);
    });
  };
}
