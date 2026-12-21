import {
  CanvasTexture, Color, Float32BufferAttribute, Group, LatheGeometry, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Vector2,
} from "three";

export function porcelain() {
  const profile = [
    [0, -0.07], [0.62, -0.07], [0.63, -0.092], [0.67, -0.092], [0.68, -0.065],
    [0.80, -0.055], [0.88, -0.03], [1.035, 0.045], [1.075, 0.075], [1.08, 0.094],
    [1.07, 0.109], [1.058, 0.112], [1.05, 0.112], [1.045, 0.111], [1.032, 0.108],
    [1.026, 0.106], [1.012, 0.101], [0.983, 0.092], [0.976, 0.089], [0.973, 0.088],
    [0.965, 0.085], [0.88, 0.036], [0.83, 0.015], [0.77, 0.003], [0.69, 0], [0, 0],
  ];
  const dish = new LatheGeometry(profile.map(([r, y]) => new Vector2(r, y)), 128);
  const glaze = profile.map((_, i) => {
    if ([12, 13, 14, 18, 19].includes(i)) return new Color("#be4819");
    return new Color(i < 7 ? "#dec4a6" : i === 22 ? "#efdbc1" : "#fff3de");
  });
  const colors = new Float32Array(dish.attributes.position.count * 3);
  glaze.forEach((color, i) => {
    for (let j = i; j < dish.attributes.position.count; j += profile.length) color.toArray(colors, j * 3);
  });
  dish.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return dish;
}

export function shade(footprint: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  if (footprint) {
    ctx.fillStyle = "#351204";
    ctx.shadowColor = "#351204";
    ctx.shadowBlur = 19;
    ctx.shadowOffsetX = 7;
    ctx.shadowOffsetY = 3;
    ctx.fill(new Path2D("M128 210 L77 62 Q128 38 179 62 Z"));
  } else {
    const fade = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    fade.addColorStop(0, "#200700c9");
    fade.addColorStop(0.52, "#22060160");
    fade.addColorStop(1, "#260a0000");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new CanvasTexture(canvas);
}

export function plated(slice: Group, dish: LatheGeometry, shadow: CanvasTexture) {
  const group = new Group();
  const plate = new Mesh(dish, new MeshStandardMaterial({ vertexColors: true, roughness: 0.26 }));
  const contact = new Mesh(new PlaneGeometry(2.12, 2.12), new MeshBasicMaterial({
    map: shadow, transparent: true, opacity: 0.74, depthWrite: false,
  }));
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = 0.002;
  slice.position.y = 0.005;
  group.add(plate, contact, slice);
  return group;
}
