import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
// +Z is forward. Merge the painted parts into one vertex-coloured mesh.
function model() {
  const wheels = [],
    parts = [],
    green = 0x354734,
    black = 0x242622,
    tan = 0x68523b,
    steel = 0xb5b39c;
  function part(g, c, x, y, z) {
    if (g.index) g = g.toNonIndexed();
    g.translate(x, y, z);
    const colors = new Float32Array(g.attributes.position.count * 3),
      color = new T.Color(c);
    for (let i = 0; i < colors.length; i += 3) color.toArray(colors, i);
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    parts.push(g);
  }
  const box = (c, x, y, z, w, h, d) =>
    part(new RoundedBoxGeometry(w, h, d, 1, 0.018), c, x, y, z);
  const disc = (c, x, y, z, r, d, side = false) => {
    let g = new T.CylinderGeometry(r, r, d, 32);
    side ? g.rotateZ(Math.PI / 2) : g.rotateX(Math.PI / 2);
    part(g, c, x, y, z);
  };
  box(green, 0, -0.25, 0, 1.72, 0.48, 3.9);
  box(black, 0, 0, -0.65, 1.53, 0.08, 2.48);
  box(green, 0, 0.1, 1.23, 1.57, 0.48, 1.43);
  box(black, 0, -0.32, 2, 2, 0.16, 0.19);
  box(steel, 0, -0.31, 2.11, 0.46, 0.12, 0.02);
  for (let i = -3; i <= 3; i++)
    box(black, i * 0.115, 0.04, 1.96, 0.075, 0.4, 0.04);
  for (const s of [-1, 1]) {
    let x = s * 0.9;
    for (const z of [-1.23, 1.23]) {
      const first = parts.length;
      disc(black, x, -0.48, z, 0.445, 0.33, true);
      disc(steel, x * 1.19, -0.48, z, 0.24, 0.04, true);
      disc(green, x * 1.22, -0.48, z, 0.15, 0.05, true);
      for (let j = 0; j < 40; j++) {
        const a = (j * Math.PI) / 20;
        for (const side of [-1, 1])
          part(
            new T.BoxGeometry(0.153, 0.03, 0.045)
              .rotateY(side * 0.22)
              .translate(side * 0.08, 0.443, 0)
              .rotateX(a),
            0x302f29,
            x,
            -0.48,
            z,
          );
        if (j % 5 === 0) {
          disc(
            black,
            x * 1.22,
            -0.48 + 0.19 * Math.cos(a),
            z + 0.19 * Math.sin(a),
            0.031,
            0.02,
            true,
          );
          disc(
            steel,
            x * 1.26,
            -0.48 + 0.09 * Math.cos(a),
            z + 0.09 * Math.sin(a),
            0.015,
            0.02,
            true,
          );
        }
      }
      const wheel = new T.Mesh(
        mergeGeometries(parts.splice(first)).translate(-x, 0.48, -z),
        new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
      );
      wheel.position.set(x, -0.48, z);
      wheels.push(wheel);
      box(green, x, 0.02, z, 0.4, 0.12, 1.15);
    }
    disc(steel, s * 0.59, 0.11, 1.96, 0.159, 0.06);
    disc(0xffedb5, s * 0.59, 0.11, 2, 0.128, 0.06);
    for (let j = -5; j <= 5; j++)
      box(
        0xd7cda6,
        s * 0.59 + j * 0.021,
        0.11,
        2.031,
        0.005,
        2 * Math.sqrt(0.015 - j * j * 0.000441),
        0.004,
      );
    box(black, s * 0.88, -0.39, -0.04, 0.24, 0.06, 1.42);
    box(black, s * 0.89, 0.23, -0.45, 0.04, 0.04, 0.19);
    box(green, s * 0.52, 0.35, 1.21, 0.033, 0.028, 1.23);
    for (let j = 0; j < 7; j++)
      box(black, s * 0.23, 0.345, 0.72 + j * 0.035, 0.3, 0.01, 0.013);
    box(black, s * 0.43, -0.035, 2.12, 0.052, 0.53, 0.06);
    part(
      new T.BoxGeometry(0.018, 0.36, 0.018).rotateZ(-0.91),
      black,
      s * 0.34,
      0.458,
      0.605,
    );
    box(black, s * 0.34 + 0.12, 0.57, 0.61, 0.33, 0.019, 0.017);
    box(black, s * 0.83, 0.49, 0.56, 0.21, 0.03, 0.03);
    disc(0xff9900, x, 0, 1.82, 0.065, 0.04);
    box(green, s * 0.82, 0.14, -0.72, 0.11, 0.37, 2.38);
    for (const z of [-0.25, -1.21]) {
      box(tan, s * 0.39, 0.16, z, 0.62, 0.2, 0.59);
      box(tan, s * 0.39, 0.42, z - 0.25, 0.62, 0.55, 0.15);
    }
    for (const z of [-1.74, -0.63, 0.56])
      box(black, s * 0.76, 0.62, z, 0.055, 0.84, 0.055);
    box(black, s * 0.76, 1.02, -0.59, 0.06, 0.06, 2.36);
    box(black, s * 0.95, 0.53, 0.57, 0.21, 0.18, 0.09);
  }
  for (const z of [-1.74, -0.63, 0.56])
    box(black, 0, 1.02, z, 1.56, 0.06, 0.06);
  box(black, 0, 0.22, 2.12, 0.91, 0.05, 0.06);
  box(black, 0, 0.34, 0.56, 1.56, 0.055, 0.07);
  box(black, 0, 0.25, 0.37, 1.48, 0.2, 0.28);
  part(
    new T.TorusGeometry(0.18, 0.019, 8, 36).rotateX(0.55),
    black,
    -0.39,
    0.4,
    0.12,
  );
  for (let j = -1; j <= 1; j++)
    part(
      new T.BoxGeometry(0.021, 0.18, 0.021)
        .translate(0, 0.09, 0)
        .rotateZ(j * 2.094)
        .rotateX(0.55),
      black,
      -0.39,
      0.4,
      0.12,
    );
  for (const x of [-0.39, 0.39])
    for (const z of [-0.5, -1.46]) {
      box(tan, x, 0.76, z, 0.32, 0.17, 0.13);
      for (let j = -2; j <= 2; j++)
        box(0x594732, x + j * 0.105, 0.265, z + 0.29, 0.092, 0.025, 0.42);
    }
  box(green, 0, 0.65, 0.59, 0.045, 0.67, 0.04);
  box(green, 0, 0.14, -1.89, 1.65, 0.4, 0.12);
  disc(black, 0, 0.09, -2.06, 0.43, 0.28);
  disc(green, 0, 0.09, -2.22, 0.25, 0.05);
  const body = new T.Mesh(
    mergeGeometries(parts),
    new T.MeshStandardMaterial({
      vertexColors: true,
      metalness: 0.32,
      roughness: 0.37,
    }),
  );
  const glass = new T.Mesh(
    new T.BoxGeometry(1.47, 0.64, 0.018),
    new T.MeshStandardMaterial({
      color: 0x78918a,
      roughness: 0.1,
      metalness: 0.58,
      transparent: true,
      opacity: 0.49,
    }),
  );
  glass.position.set(0, 0.66, 0.56);
  const plate = document.createElement("canvas");
  plate.width = 512;
  plate.height = 128;
  const ctx = plate.getContext("2d");
  ctx.fillStyle = "#eadcb5";
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = "#19231b";
  ctx.font = "bold 65px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("TIGER COVE", 256, 88);
  const texture = new T.CanvasTexture(plate);
  texture.colorSpace = T.SRGBColorSpace;
  const badge = new T.Mesh(
    new T.PlaneGeometry(0.46, 0.115),
    new T.MeshBasicMaterial({ map: texture }),
  );
  badge.position.set(0, -0.31, 2.13);
  body.add(glass, badge);
  const rig = new T.Group();
  rig.add(body, ...wheels);
  rig.roll = (d) => {
    wheels.forEach((w) => (w.rotation.x = d / 0.45));
    body.position.y = 0.014 * Math.sin(d * 3.4);
    body.rotation.z = 0.012 * Math.sin(d * 2.1);
  };
  return rig;
}
export function drive(ST) {
  const host = document.querySelector("#vehicle"),
    finish = document.querySelector(".finish"),
    title = finish.querySelector("h2"),
    route = document.querySelector(".route");
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true }),
    scene = new T.Scene(),
    car = model(),
    camera = new T.PerspectiveCamera(31, 1, 0.1, 30);
  camera.position.z = 10;
  const env = new T.TextureLoader().load("./reflections.webp", () => draw());
  env.mapping = T.EquirectangularReflectionMapping;
  env.colorSpace = T.SRGBColorSpace;
  scene.environment = env;
  scene.environmentIntensity = 0.72;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const sun = new T.DirectionalLight(0xffedce, 3);
  sun.position.set(-4, 6, 4);
  scene.add(car, sun, new T.HemisphereLight(0xfff9ec, 0x72634b, 0.75));
  host.append(renderer.domElement);
  document.body.classList.add("driving");
  const smooth = (x) => {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  };
  const cards = [...route.querySelectorAll(".chapter-card")];
  const trail = route.querySelector(".drive-trail path");
  let w, h, start, end, res, waypoints;
  function routePosition(y) {
    const next = waypoints.findIndex((point) => point.y >= y);
    if (next <= 0)
      return {
        x: waypoints[next === 0 ? 0 : waypoints.length - 1].x,
        heading: 0,
      };
    const from = waypoints[next - 1],
      to = waypoints[next];
    const t = (y - from.y) / (to.y - from.y);
    const slope = (6 * t * (1 - t) * (to.x - from.x)) / (to.y - from.y);
    return {
      x: from.x + (to.x - from.x) * smooth(t),
      heading: Math.atan(slope),
    };
  }
  function measure() {
    w = document.documentElement.clientWidth;
    h = finish.firstChild.offsetHeight;
    start = route.offsetTop;
    end = finish.offsetTop;
    waypoints = [{ x: w / 2, y: 0 }];
    cards.forEach((card, index) => {
      const right = index % 2 === 0;
      const x = right
        ? card.offsetLeft * 0.56
        : (w + card.offsetLeft + card.offsetWidth) / 2;
      for (const fraction of [0.12, 0.88])
        waypoints.push({ x, y: card.offsetTop + card.offsetHeight * fraction });
    });
    waypoints.push({ x: w * 0.5, y: route.offsetHeight });
    let path = "M " + waypoints[0].x + " 0";
    waypoints.slice(1).forEach((to, i) => {
      const from = waypoints[i],
        third = (to.y - from.y) / 3;
      path += ` C ${from.x} ${from.y + third} ${to.x} ${to.y - third} ${to.x} ${to.y}`;
    });
    trail.setAttribute("d", path);
    draw();
  }
  function draw() {
    const raw = (scrollY - end) / h,
      p = raw > 0 ? raw / 1.5 : raw,
      enter = smooth((scrollY + h * 0.5 - start) / (h * 0.18)),
      turn = smooth((p + 0.48) / 0.48),
      across = smooth(p / 0.78),
      face = smooth((p - 0.78) / 0.36),
      zoom = smooth((p - 1.04) / 0.47);
    title.style.clipPath = "inset(-15% " + (100 - 100 * across) + "% -15% -2%)";
    title.style.opacity = 1 - smooth((p - 0.99) / 0.23);
    const alpha = enter * (1 - smooth((p - 1.32) / 0.2));
    host.hidden = alpha === 0;
    if (!alpha) return;
    const mobile = w <= 800,
      position = routePosition(scrollY + h * 0.5 - start),
      lane = position.x / w;
    let x = lane + (0.14 - lane) * turn + 0.72 * across - 0.36 * face,
      y = 0.5 - 0.19 * turn + 0.17 * zoom;
    const base = Math.min(mobile ? w * 0.24 : w * 0.158, 185, h * 0.32);
    let size = base * (1 + 0.25 * turn) + zoom * 1.55 * Math.min(w, h);
    let pixels = size > 300 ? 1024 : 384;
    if (pixels !== res) {
      renderer.setSize(pixels, pixels, false);
      res = pixels;
    }
    host.style.width = host.style.height = "1px";
    const canvas = renderer.domElement;
    canvas.style.width = canvas.style.height = size + "px";
    host.style.transform =
      "translate3d(" +
      (x * w - size / 2) +
      "px," +
      (y * h - size / 2) +
      "px,0)";
    host.style.opacity = alpha;
    const distance = ((scrollY - start) * 5.3) / base;
    car.roll(distance);
    camera.position.z = 10 - 3 * zoom;
    car.rotation.set(
      1.14 - 0.94 * turn - 0.15 * face,
      position.heading * (1 - turn) +
        1.47 * (turn - face) -
        (mobile ? 0 : 0.66) * Math.sin(Math.PI * turn) +
        0.05 * Math.sin(distance * 0.27) * (1 - turn) -
        0.46 * Math.sin(Math.PI * face),
      0,
    );
    renderer.render(scene, camera);
  }
  measure();
  const trigger = ST.create({
    start: 0,
    end: "max",
    onRefresh: measure,
    onUpdate: draw,
  });
  ST.refresh();
  return () => {
    trigger.kill();
    renderer.dispose();
    env.dispose();
    car.traverse((o) => {
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    });
    trail.removeAttribute("d");
    host.replaceChildren();
    document.body.classList.remove("driving");
    title.removeAttribute("style");
  };
}
