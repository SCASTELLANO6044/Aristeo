import {
  DirectionalLight, Fog, HemisphereLight, MathUtils, Mesh, MeshBasicMaterial,
  OrthographicCamera, PlaneGeometry, Scene, SRGBColorSpace, TextureLoader, WebGLRenderer,
} from "three";
import { plated, porcelain, shade } from "./plate";
import { makeSlice } from "./slice";

const { lerp } = MathUtils;

export async function createCarousel(
  canvas: HTMLCanvasElement,
  panel: HTMLElement,
  items: { id: string; image: string }[],
) {
  const loader = new TextureLoader();
  const maps = await Promise.all(items.map(item => loader.loadAsync(item.image)));
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL 2 unavailable");
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 20000);
  camera.position.z = 8000;
  const key = new DirectionalLight(0xfff9ef, 2.15);
  key.position.set(-4, 6, 3.5);
  const rim = new DirectionalLight(0xffe7c4, 1.3);
  rim.position.set(1, 4, -5);
  scene.add(key, rim, new HemisphereLight(0xfffaf5, 0xffcdaa, 1.78));
  const dish = porcelain();
  const contact = shade(true);
  const shadeMap = shade(false);
  const models = maps.map((map, i) => {
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;
    return plated(makeSlice(items[i].id, map), dish, contact);
  });

  // Two runs of the selection complete the circle without a visible wrap.
  const stations = [...models, ...models.map(model => model.clone())].map(model => {
    const shadow = new Mesh(new PlaneGeometry(), new MeshBasicMaterial({
      map: shadeMap, transparent: true, depthWrite: false, fog: false,
    }));
    scene.add(model, shadow);
    return { model, shadow, x: 0, y: 0, width: 0, depth: 0 };
  });
  const step = Math.PI * 2 / stations.length;
  const fog = new Fog(0x330d04);
  scene.fog = fog;
  let width = 0, height = 0, detailWidth = 0, detailHeight = 0;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    detailWidth = panel.offsetWidth;
    detailHeight = panel.offsetHeight;
    const dpr = Math.min(Math.max(1.45, devicePixelRatio), 2, 2200 / Math.max(width, height));
    renderer.setSize(Math.round(width * dpr), Math.round(height * dpr), false);
    camera.right = width / 2;
    camera.left = -width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
  }

  function render(position: number, focus: number, spin: number, time: number, velocity: number) {
    const mobile = detailWidth === width;
    const diameter = mobile ? Math.min(width * 0.8, height * 0.57) : Math.min(width * 0.318, height * 0.68);
    const radius = mobile ? width * 0.88 : Math.min(width * 0.43, height * 0.93);
    const center = lerp(width / 2, (width - (mobile ? 0 : detailWidth)) / 2, focus);
    const front = lerp(height * (mobile ? 0.445 : 0.53), (height - (mobile ? detailHeight : 0)) * 0.52, focus);
    const enlarged = mobile ? Math.min(width * 0.99, (height - detailHeight) * 1.2) : diameter * 1.58;
    const field = diameter * 3.8;
    fog.near = 8000 + field * lerp(0.05, 0, focus);
    fog.far = 8000 + field * lerp(1.52, 1.16, focus);

    stations.forEach((station, i) => {
      const { model, shadow } = station;
      const angle = (i - position) * step;
      const depth = (1 - Math.cos(angle)) / 2;
      const distance = Math.sqrt(depth);
      const size = lerp(diameter, enlarged, focus) / (1 + distance * 1.03);
      const orbit = radius * (1 - depth * (mobile ? 0.42 : 0.2)) * (1 + focus * (mobile ? 0.1 : 0.32));
      const x = center + Math.sin(angle) * orbit;
      const y = front - height * distance * (mobile ? 0.24 : 0.31) * (1 - focus * 0.6);
      const float = Math.sin(time * 1.5 + i * 2.3) * size * 0.011;
      const z = -field * lerp(depth, distance, 0.75 + focus * 0.8);
      const scale = size / 2.16;
      station.x = x;
      station.y = y;
      station.width = size;
      station.depth = depth;
      model.visible = shadow.visible = x + size / 2 > 0 && x - size / 2 < width;
      if (!model.visible) return;
      model.scale.setScalar(scale);
      model.position.set(x - width / 2, height / 2 - y + float, z);
      model.rotation.set(
        0.68 - 0.18 * distance + 0.018 * Math.sin(time + i),
        -0.98 + angle + spin * Math.max(0, 1 - 4 * depth),
        -0.06 * Math.sin(angle) + velocity * 0.11, "ZXY",
      );
      shadow.scale.set(size, size * 0.23, 1);
      shadow.position.set(model.position.x, height / 2 - y - size * 0.43, z - scale * 0.5);
      shadow.material.opacity = (0.65 - depth * 0.42) * (1 - 0.7 * focus);
    });
    renderer.render(scene, camera);
  }

  function hit(x: number, y: number) {
    let nearest = -1;
    stations.forEach((station, i) => {
      const dx = (x - station.x) / (station.width * 0.5);
      const dy = (y - station.y) / (station.width * 0.36);
      if (dx * dx + dy * dy < 1 && (nearest === -1 || station.depth < stations[nearest].depth)) {
        nearest = i;
      }
    });
    return nearest;
  }

  function dispose() {
    scene.traverse(object => {
      if (object instanceof Mesh) {
        object.geometry.dispose();
        object.material.dispose();
      }
    });
    for (const texture of [...maps, contact, shadeMap]) texture.dispose();
    renderer.dispose();
  }

  return { resize, render, hit, dispose };
}
