import {
  Color, DoubleSide, Group, Mesh, MeshStandardMaterial, PlaneGeometry, type Texture,
} from "three";

// Photo landmarks in a 500-unit square: tip, two ends of the crust, and biscuit base.
const cuts = {
  clasica:   [50, 365, 270, 61, 460, 194, 39, 478, 447, 380],
  canaria:   [46, 337, 238, 39, 464, 177, 36, 468, 449, 385],
  pistacho:  [48, 366, 248, 59, 462, 191, 39, 478, 445, 385],
  chocolate: [46, 351, 254, 44, 467, 178, 39, 469, 445, 367],
};

type Surface = (u: number, v: number) => [number, number, number, number, number];

function surface(parent: Group, material: MeshStandardMaterial, point: Surface) {
  const mesh = new PlaneGeometry(1, 1, 40, 40);
  const { position, uv } = mesh.attributes;
  for (let i = 0; i < position.count; i++) {
    const [x, y, z, s, t] = point(uv.getX(i), uv.getY(i));
    position.setXYZ(i, x, y, z);
    uv.setXY(i, s / 500, 1 - t / 500);
  }
  mesh.computeVertexNormals();
  parent.add(new Mesh(mesh, material));
}

export function makeSlice(id: string, map: Texture) {
  const slice = new Group();
  const cream = new MeshStandardMaterial({ map, roughness: 0.81, side: DoubleSide });
  const crust = cream.clone();
  crust.color = new Color("#dfad83");
  const [tx, ty, lx, ly, rx, ry, bx, by, ex, ey] = cuts[id as keyof typeof cuts];
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  function shape(u: number, v: number, h: number) {
    const side = v * 2 - 1;
    const wave = Math.sin(24 * v) + 0.45 * Math.sin(57 * v);
    const edge = Math.exp(-(((u - 0.94) / 0.085) ** 2));
    const height = 0.34 + 0.04 * u + edge * (0.105 + 0.022 * wave)
      + 0.006 * Math.sin(25 * u + 6 * v) * u;
    const x = side * (0.009 + 0.411 * u) * (1 + 0.012 * Math.sin(12 * h + 8 * u));
    const ripple = 0.008 * wave + 0.004 * Math.sin(72 * v + 3 * h);
    const z = 0.675 - u * (1.32 - 0.105 * side ** 2) + ripple * u ** 6;
    return [x, height * h, z] as const;
  }

  surface(slice, cream, (u, v) => [
    ...shape(u, v, 1),
    mix(tx, mix(lx, rx, v), u),
    mix(ty, mix(ly, ry, v) - 25 * Math.sin(v * Math.PI), u),
  ]);
  for (const side of [0, 1]) {
    surface(slice, cream, (u, h) => [
      ...shape(u, side, h),
      mix(mix(bx, ex, u), mix(tx, rx, u), h),
      mix(mix(by, ey, u), mix(ty, ry, u), h),
    ]);
  }
  surface(slice, crust, (v, h) => [
    ...shape(1, v, h),
    mix(tx, mix(lx, rx, v), 0.84 + h * 0.16),
    mix(ty, mix(ly, ry, v) - 25 * Math.sin(v * Math.PI), 0.84 + h * 0.16),
  ]);
  surface(slice, cream, (v, h) => [...shape(0, v, h), mix(bx, tx, h), mix(by, ty, h)]);
  return slice;
}
