import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
// +Z is forward. Merge the painted parts into one vertex-coloured mesh.
function model() {
  const parts = [],
    green = 0x50623e,
    black = 0x242622,
    tan = 0xab7042,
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
    part(new RoundedBoxGeometry(w, h, d, 1, 0.045), c, x, y, z);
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
      disc(black, x, -0.48, z, 0.445, 0.33, true);
      disc(steel, x * 1.19, -0.48, z, 0.24, 0.04, true);
      disc(green, x * 1.22, -0.48, z, 0.15, 0.05, true);
      box(green, x, 0.02, z, 0.4, 0.12, 1.15);
    }
    disc(steel, s * 0.59, 0.11, 1.96, 0.159, 0.06);
    disc(0xffedb5, s * 0.59, 0.11, 2, 0.128, 0.06);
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
  box(0x91ada7, 0, 0.66, 0.56, 1.47, 0.64, 0.04);
  box(green, 0, 0.65, 0.59, 0.045, 0.67, 0.04);
  box(green, 0, 0.14, -1.89, 1.65, 0.4, 0.12);
  disc(black, 0, 0.09, -2.06, 0.43, 0.28);
  disc(green, 0, 0.09, -2.22, 0.25, 0.05);
  return new T.Mesh(
    mergeGeometries(parts),
    new T.MeshStandardMaterial({ vertexColors: true }),
  );
}
export function drive(ST) {
  const host = document.querySelector("#vehicle"),
    finish = document.querySelector(".finish"),
    title = finish.querySelector("h2"),
    route = document.querySelector(".route");
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true }),
    scene = new T.Scene(),
    car = model(),
    camera = new T.OrthographicCamera(-2.65, 2.65, 2.65, -2.65, 0.1, 30);
  camera.position.z = 10;
  const sun = new T.DirectionalLight(0xffedce, 3);
  sun.position.set(-4, 6, 4);
  scene.add(car, sun, new T.HemisphereLight(0xfff9ec, 0xe8d7ba, 1.6));
  host.append(renderer.domElement);
  document.body.classList.add("driving");
  const smooth = (x) => {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  };
  let w, h, start, end, res;
  function measure() {
    w = document.documentElement.clientWidth;
    h = finish.firstChild.offsetHeight;
    start = route.offsetTop;
    end = finish.offsetTop;
    draw();
  }
  function draw() {
    const p = (scrollY - end) / h,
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
      lane = mobile ? 0.09 : 0.5;
    let x = lane + (0.14 - lane) * turn + 0.72 * across - 0.36 * face,
      y = 0.5 - 0.19 * turn + 0.17 * zoom;
    const base = Math.min(mobile ? w * 0.24 : w * 0.158, 185, h * 0.32);
    let size = base * (1 + 0.25 * turn) + zoom * 2 * Math.min(w, h);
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
    car.rotation.set(1.31 - 1.04 * turn - 0.21 * face, 1.42 * (turn - face), 0);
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
    car.geometry.dispose();
    car.material.dispose();
    host.replaceChildren();
    document.body.classList.remove("driving");
    title.removeAttribute("style");
  };
}
