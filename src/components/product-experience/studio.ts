import * as T from "three";
import { carton, group, mesh } from "./carton";
import { nature, bedX, bedY } from "./nature";

const s = T.MathUtils.smootherstep;
const pi = Math.PI;
export function createStudio(canvas: HTMLCanvasElement) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(22, 1, 0.1, 55);
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const compact = window.matchMedia("(max-width: 800px)").matches;
  const world = group(scene, "Studio");
  const pivot = group(world, "Product");
  const model = carton(pivot);
  const grow = nature(world, compact);
  const sky = new T.HemisphereLight(0xfffdf8, 0xe5dfcf, 1.54);
  const key = new T.DirectionalLight(0xfffcf7, 2.02);
  key.position.set(-4, 6, 5);
  const rim = new T.DirectionalLight(0xe1f4ff, 1.38);
  rim.position.set(4, 3, -2);
  scene.add(sky, key, rim);
  const studio = document.createElement("canvas");
  studio.width = 512;
  studio.height = 256;
  const ctx = studio.getContext("2d")!;
  ctx.fillStyle = "#8b9cae";
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = "white";
  ctx.fillRect(40, 28, 112, 142);
  ctx.fillRect(355, 10, 58, 162);
  ctx.fillStyle = "#1c3653";
  ctx.fillRect(211, 0, 87, 256);
  const env = new T.CanvasTexture(studio);
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  scene.environment = env;
  scene.environmentIntensity = 0.24;
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const brush = shade.getContext("2d")!;
  const grad = brush.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "#16263ebd");
  grad.addColorStop(0.38, "#243a545a");
  grad.addColorStop(1, "#26395000");
  brush.fillStyle = grad;
  brush.fillRect(0, 0, 128, 128);
  const texture = new T.CanvasTexture(shade);
  const shadowMat = new T.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  });
  const shadow = mesh(world, new T.PlaneGeometry(3.1, 0.49), shadowMat);
  const earthShadow = mesh(
    world,
    new T.PlaneGeometry(2.25, 0.37),
    shadowMat.clone(),
    bedX,
    bedY - 0.04,
    -0.35,
  );
  const v = new T.Vector3();
  const parked = new T.Vector3();
  const inverseNeck = new T.Quaternion();
  const pouchAngle = new T.Quaternion().setFromEuler(new T.Euler(0.1, -0.22, -0.55));
  const restingAngle = new T.Quaternion().setFromEuler(
    new T.Euler(-0.58, 0.26, -0.29),
  );
  let width = 0,
    height = 0;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        width < 800 ? 1.35 : 1.65,
        Math.sqrt(2650000 / (width * height)),
      ),
    );
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  function render(p: number, design: number, small: boolean) {
    const range = (a: number, b: number) => s(p, a, b);
    const pulse = (a: number, b: number, c: number, d: number) =>
      range(a, b) - range(c, d);
    const unfold = pulse(24, 37, 48.6, 54.9);
    const lift = pulse(22, 25.8, 54.1, 56) + pulse(83, 84.6, 92.7, 94.3);
    const pitch = pulse(84.6, 86.6, 90.9, 93.1);
    const show = pulse(53, 58, 76, 78);
    const scan = pulse(67, 70, 75.5, 78);
    const plant = range(76.8, 79.6);
    const detach = pulse(78.6, 80.3, 82.6, 84.2);
    const close = range(95, 98);
    const zoom = pulse(9, 13, 20, 24);
    const flat = pulse(22, 33, 48.4, 55.7);
    const yaw =
      -0.64 +
      0.64 * range(0, 9) -
      halfTurn(p, 10, 13) -
      halfTurn(p, 13.5, 16) -
      halfTurn(p, 16.5, 19) -
      halfTurn(p, 20.3, 23.5);
    pivot.rotation.order = "ZXY";
    pivot.rotation.set(
      0.12 - 0.12 * flat + 0.13 * plant,
      yaw -
        0.52 * range(49, 55) -
        (pi / 2 - 0.52) * range(55, 59) -
        (pi / 2) * range(67, 71) +
        (pi + 0.77) * range(75.5, 78.6) +
        0.67 * pulse(77, 79, 83.4, 85.6) -
        1.27 * range(91, 96),
      -1.89 * pitch,
    );
    const span =
      4.88 -
      0.59 * zoom +
      0.95 * flat -
      0.29 * show -
      0.67 * scan -
      0.32 * plant +
      0.24 * pitch;
    // Reserve the entire pour, including the mound, inside the illustration area.
    const fit = Math.max(
      span,
      (small
        ? 2.8 + 2.05 * flat + 1.7 * plant + 0.65 * pitch
        : Math.max(flat * 9.1, plant * (7.1 + pitch))) / camera.aspect,
    );
    camera.position.set(0, 0, fit / (2 * Math.tan((11 * pi) / 180)));
    camera.updateMatrixWorld();
    const across = fit * camera.aspect;
    world.position.x = small
      ? 0
      : across *
        (0.06 * (1 - flat) -
          0.25 * show -
          0.075 * scan +
          0.02 * pitch +
          0.11 * plant);
    world.position.y = -0.1;
    pivot.scale.setScalar(1 - 0.14 * plant - 0.07 * pitch);
    pivot.position.set(
      -0.5 * unfold - 0.22 * pitch - 0.78 * plant - (small ? 0.38 * scan : 0),
      -0.84 * (1 - range(0, 9)) + 0.87 * pitch + 0.13 * (plant - close),
      0,
    );
    model.pose(
      unfold,
      lift,
      pulse(31, 37, 48, 51),
      design,
      range(76, 77),
      plant,
      range(84.1, 85.4),
    );
    if (detach > 0) {
      // Move the pouch out of carton space so the seed falls vertically.
      parked.set(bedX, 0.65, 0.16);
      world.localToWorld(parked);
      const side = model.faces[3];
      model.packet.position.lerp(side.worldToLocal(parked), detach);
      side.getWorldQuaternion(inverseNeck).invert().multiply(pouchAngle);
      model.packet.quaternion.slerp(inverseNeck, detach);
    }
    // Park the loose cap in studio space, independent of the tilting spout.
    const parkedWeight = pulse(83.6, 84.6, 93.1, 93.9);
    if (parkedWeight > 0) {
      parked.set(1.49, 1.52, 0.18);
      world.localToWorld(parked);
      model.cap.position.lerp(model.neck.worldToLocal(parked), parkedWeight);
      model.neck
        .getWorldQuaternion(inverseNeck)
        .invert()
        .multiply(restingAngle);
      model.cap.quaternion.slerp(inverseNeck, parkedWeight);
    }
    shadow.position.set(pivot.position.x + 0.12, -1.52, -0.33);
    shadow.scale.x = 1 + 0.4 * flat;
    shadowMat.opacity =
      0.77 - 0.59 * flat - 0.47 * pitch - 0.25 * (plant - close);
    earthShadow.visible = p > 77;
    earthShadow.scale.setScalar(range(77, 79.6));
    grow(p, model.mouth, model.packet);
    renderer.render(scene, camera);
    const project = (obj: T.Object3D) => {
      obj.getWorldPosition(v);
      v.project(camera);
      return [((1 + v.x) * width) / 2, ((1 - v.y) * height) / 2];
    };
    const face = p < 11.6 ? 0 : p < 14.8 ? 1 : p < 17.8 ? 2 : p < 19.8 ? 3 : 4;
    const target = [
      model.faces[0],
      model.faces[1],
      model.faces[2],
      model.faces[3],
      model.packet,
    ][face];
    return {
      anchors: model.anchors.map(project),
      focus: project(target),
      face,
      width,
      height,
    };
  }
  function dispose() {
    const resources = new Set<T.Material | T.BufferGeometry | T.Texture>();
    scene.traverse((obj) => {
      if (obj instanceof T.Mesh) {
        if (obj instanceof T.InstancedMesh) obj.dispose();
        resources.add(obj.geometry);
        resources.add(obj.material);
        if (obj.material.map) resources.add(obj.material.map);
      }
    });
    model.ads.forEach((t) => resources.add(t));
    resources.add(env);
    resources.forEach((resource) => resource.dispose());
    // The same canvas can be re-used when the motion preference changes.
    // Three's 3D fallback textures require unpack flags to be at their defaults.
    const gl = renderer.getContext();
    if (!gl.isContextLost()) {
      renderer.resetState();
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    }
    renderer.dispose();
  }
  return { resize, render, dispose };
}

function halfTurn(p: number, start: number, end: number) {
  return (pi / 2) * s(p, start, end);
}
