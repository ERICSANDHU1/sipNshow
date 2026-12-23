import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { print } from "./artwork";
import { campaigns } from "@/data/experience";

const half = Math.PI / 2;
export function group(parent: T.Object3D, name: string, x = 0, y = 0, z = 0) {
  const node = new T.Group();
  node.name = name;
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}
export function mesh(
  parent: T.Object3D,
  geo: T.BufferGeometry,
  mat: T.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const node = new T.Mesh(geo, mat);
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}
export const board = (color: string) =>
  new T.MeshStandardMaterial({ color, roughness: 0.78, side: T.DoubleSide });

export function carton(parent: T.Group) {
  const body = group(parent, "Carton body", 0, 0, 0.5);
  const paper = board("#f3f0e6"),
    crease = board("#ccc5b4");
  const front = group(body, "Front panel");
  const left = group(body, "Left panel", -0.5);
  const right = group(body, "Right panel", 0.5);
  const back = group(right, "Back panel", 1);
  const blank = new RoundedBoxGeometry(1, 2.32, 0.013, 2, 0.006);
  const labels = new T.PlaneGeometry(0.998, 2.318);
  const ads = campaigns.map((_, i) => print("ad", i));
  const ad = board("#ffffff"),
    overlay = board("#ffffff");
  overlay.transparent = true;
  overlay.depthWrite = false;
  const bases: T.Group[] = [];
  const faces = [front, right, back, left].map((joint, i) => {
    const panel = group(joint, "Printable surface", [0, 0.5, 0.5, -0.5][i]);
    mesh(panel, blank, paper, 0, -0.22);
    const art = i === 1 ? ad : board("#ffffff");
    art.map = i === 1 ? ads[0] : print(["front", "ad", "qr", "info"][i]);
    mesh(panel, labels, art, 0, -0.22, 0.007).name = [
      "Identity",
      "Advertising artwork",
      "QR artwork",
      "Information",
    ][i];
    if (i === 1) mesh(panel, labels, overlay, 0, -0.22, 0.008);
    const base = group(panel, "Bottom flap", 0, -1.38);
    const depth = i % 2 ? 0.46 : 0.5;
    mesh(
      base,
      new T.BoxGeometry(0.983, depth, 0.006),
      i % 2 ? crease : paper,
      0,
      -depth / 2,
    );
    bases.push(base);
    return panel;
  });
  const roofs = [faces[0], faces[2]].map((panel, i) => {
    const pivot = group(panel, "Roof panel", 0, 0.94);
    const shape = new T.Shape();
    const slope = Math.SQRT1_2;
    shape.moveTo(-0.5, 0);
    shape.lineTo(0.5, 0);
    shape.lineTo(0.5, slope);
    shape.lineTo(-0.5, slope);
    shape.closePath();
    if (!i) {
      const hole = new T.Path();
      hole.absarc(0, 0.35, 0.141, 0, 2 * Math.PI, true);
      shape.holes.push(hole);
    }
    mesh(
      pivot,
      new T.ExtrudeGeometry(shape, {
        depth: 0.009,
        bevelEnabled: false,
        curveSegments: 24,
      }),
      board("#e7e3d9"),
    );
    mesh(pivot, new T.BoxGeometry(0.99, 0.008, 0.004), crease, 0, 0.01, 0.01);
    const seal = group(pivot, "Top seal", 0, slope);
    mesh(
      seal,
      new RoundedBoxGeometry(1, 0.145, 0.011, 2, 0.005),
      paper,
      0,
      0.072,
      0.006,
    );
    mesh(seal, new T.BoxGeometry(0.99, 0.005, 0.011), crease, 0, 0.032, 0.007);
    return { pivot, seal };
  });
  const gussets = [faces[1], faces[3]].map((face) => {
    const hinge = group(face, "Gusset crease", 0, 0.94);
    const triangle = new T.Shape();
    triangle.moveTo(-0.5, 0);
    triangle.lineTo(0.5, 0);
    triangle.lineTo(0, 0.5);
    triangle.closePath();
    mesh(
      hinge,
      new T.ExtrudeGeometry(triangle, { depth: 0.005, bevelEnabled: false }),
      board("#e4ddcd"),
    ).name = "Triangular gusset";
    for (const sign of [-1, 1]) {
      const edge = mesh(
        hinge,
        new T.BoxGeometry(0.694, 0.008, 0.005),
        crease,
        sign * 0.25,
        0.248,
        0.005,
      );
      edge.rotation.z = (-sign * Math.PI) / 4;
    }
    mesh(face, new T.BoxGeometry(0.993, 0.009, 0.007), crease, 0, 0.94, 0.004);
    return hinge;
  });
  const neck = group(roofs[0].pivot, "Spout", 0, 0.35, 0.009);
  const ring = new T.Shape();
  ring.absarc(0, 0, 0.176, 0, 2 * Math.PI, false);
  const bore = new T.Path();
  bore.absarc(0, 0, 0.14, 0, 2 * Math.PI, true);
  ring.holes.push(bore);
  const plastic = board("#fdfcf4");
  plastic.roughness = 0.36;
  mesh(
    neck,
    new T.ExtrudeGeometry(ring, {
      depth: 0.133,
      bevelEnabled: false,
      curveSegments: 28,
    }),
    plastic,
  );
  mesh(neck, new T.CircleGeometry(0.14, 40), board("#203d57"), 0, 0, 0.002);
  for (const z of [0.014, 0.052, 0.085, 0.118]) {
    mesh(
      neck,
      new T.TorusGeometry(z < 0.02 ? 0.192 : 0.177, 0.011, 8, 48),
      plastic,
      0,
      0,
      z,
    );
  }
  const mouth = group(neck, "Opening", 0, 0, 0.14);
  // Single-use membrane recessed inside the threaded neck, below the lid.
  const seal = group(neck, "Pull-ring membrane");
  mesh(seal, new T.CylinderGeometry(0.139, 0.139, 0.012, 48), board("#89aac7")).rotation.x = half;
  mesh(seal, new T.TorusGeometry(0.13, 0.006, 8, 48), plastic);
  const tab = group(seal, "Pull tab", 0, 0.094, 0.014);
  mesh(tab, new T.BoxGeometry(0.05, 0.039, 0.028), plastic);
  mesh(tab, new T.TorusGeometry(0.092, 0.019, 12, 48), plastic, 0, -0.092, 0.01);
  const cap = group(neck, "Screw cap");
  const lid = mesh(
    cap,
    new T.CylinderGeometry(0.211, 0.211, 0.145, 64, 1, true),
    plastic,
  );
  lid.rotation.x = half;
  mesh(cap, new T.CircleGeometry(0.211, 64), plastic, 0, 0, 0.072);
  mesh(cap, new T.TorusGeometry(0.2, 0.011, 8, 56), plastic, 0, 0, -0.071);
  for (const z of [-0.04, 0, 0.04]) {
    mesh(cap, new T.TorusGeometry(0.199, 0.009, 6, 48), crease, 0, 0, z);
  }
  const ribs = new T.InstancedMesh(
    new T.BoxGeometry(0.008, 0.009, 0.122),
    plastic,
    80,
  );
  for (let i = 0; i < 80; i++) {
    const a = (i * Math.PI) / 40;
    ribs.setMatrixAt(
      i,
      new T.Matrix4()
        .makeRotationZ(a)
        .setPosition(0.211 * Math.cos(a), 0.211 * Math.sin(a), 0),
    );
  }
  cap.add(ribs);
  mesh(cap, new T.TorusGeometry(0.19, 0.004, 6, 56), crease, 0, 0, 0.074);
  const packet = group(faces[3], "Seed pouch", 0, -0.94, 0.024);
  const seedArt = board("#ffffff");
  seedArt.map = print("seed");
  mesh(
    packet,
    new RoundedBoxGeometry(0.61, 0.67, 0.031, 2, 0.012),
    board("#92c8ed"),
  );
  mesh(packet, new T.PlaneGeometry(0.6, 0.66), seedArt, 0, 0, 0.016);
  const anchors = [
    group(faces[3], "Paper", -0.39, 0.61, 0.02),
    cap,
    tab,
    group(faces[1], "Campaign", 0.4, 0.34, 0.02),
    group(faces[2], "Scan", 0.32, -0.17, 0.02),
    packet,
  ];
  return {
    body,
    mouth,
    anchors,
    faces,
    packet,
    ads,
    cap,
    neck,
    pose(
      fold: number,
      lift: number,
      detach: number,
      design: number,
      pour: number,
      plant: number,
      open: number,
    ) {
      const step = (a: number, b: number) =>
        T.MathUtils.smootherstep(fold, a, b);
      left.rotation.y = -half * (1 - step(0.22, 0.91));
      right.rotation.y = half * (1 - step(0.25, 0.94));
      back.rotation.y = half * (1 - step(0.15, 0.82));
      roofs.forEach(({ pivot, seal }) => {
        pivot.rotation.x = (-Math.PI / 4) * (1 - step(0.045, 0.62));
        seal.rotation.x = (Math.PI / 4) * (1 - step(0, 0.43));
      });
      gussets.forEach(
        (hinge) =>
          (hinge.rotation.x = -0.42 * Math.sin(Math.PI * step(0.05, 0.85))),
      );
      bases.forEach(
        (joint, i) =>
          (joint.rotation.x =
            half * (1 - step(i % 2 ? 0.12 : 0.03, i % 2 ? 0.81 : 0.65))),
      );
      const free = T.MathUtils.smoothstep(lift, 0.32, 1);
      cap.position.set(
        0.73 * (1 - pour) * free,
        0.32 * (1 - pour) * free,
        0.106 + 0.68 * lift,
      );
      cap.rotation.set(-0.35 * free * (1 - pour), 0, lift * Math.PI * 5);
      // Separate the seal for the exploded view, then remove it once before pouring.
      const exploded = step(0.45, 1);
      seal.visible = open < 1;
      seal.position.set(-0.5 * exploded, 0.18 * exploded + 0.3 * open, 0.068 + 0.38 * exploded + 0.5 * open);
      seal.rotation.set(-0.25 * exploded, 0.25 * exploded, -0.32 * exploded);
      tab.rotation.x = -0.34 * exploded - 1.08 * open;
      seal.scale.setScalar((1 + 0.72 * exploded) * (1 - T.MathUtils.smoothstep(open, 0.65, 1)));
      packet.position.set(
        (-0.26 + 1.19 * plant) * detach,
        -0.94 - (0.59 - 0.53 * plant) * detach,
        0.024 + 0.29 * detach,
      );
      packet.rotation.z = (0.13 - 1.94 * plant) * detach;
      const index = Math.floor(design);
      ad.map = ads[index];
      overlay.map = ads[(index + 1) % ads.length];
      overlay.opacity = T.MathUtils.smootherstep(design - index, 0.38, 0.62);
    },
  };
}
