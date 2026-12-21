import {
  DirectionalLight, Group, HemisphereLight, MathUtils, Mesh, MeshBasicMaterial,
  OrthographicCamera, PlaneGeometry, Scene, SRGBColorSpace, Texture, WebGLRenderer,
} from "three";
import { makeBox } from "./box";

const { lerp, smoothstep } = MathUtils;

export async function createScene(canvas: HTMLCanvasElement, origin: HTMLElement, image: HTMLImageElement) {
  const logo = new Image();
  logo.src = "/aristeo.svg";
  image.loading = "eager";
  await Promise.all([image.decode(), logo.decode()]);

  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL 2 unavailable");
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 1, 6000);
  camera.position.z = 3000;
  const key = new DirectionalLight(0xfff6eb, 2.7);
  key.position.set(-2, 4, 3);
  const rim = new DirectionalLight(0xffc28a, 1.8);
  rim.position.set(3, 1, -3);
  scene.add(key, rim, new HemisphereLight(0xfffaff, 0xffc098, 1.65));

  const product = new Group();
  const { tray, lid, inside, board, shadow } = makeBox(logo);
  const photo = new Texture(image);
  photo.colorSpace = SRGBColorSpace;
  photo.needsUpdate = true;
  // Upload the photo before the first frame that lifts the lid.
  renderer.initTexture(photo);
  const cake = new Mesh(new PlaneGeometry(), new MeshBasicMaterial({
    map: photo, transparent: true, alphaTest: 0.02,
  }));
  product.add(tray, lid, cake);
  scene.add(product);

  let height = 0, revealSize = 0;
  let entryX = 0, entryY = 0, entrySize = 0;
  let targetX = 0, targetY = 0, targetSize = 0;

  function resize() {
    const source = origin.getBoundingClientRect();
    const target = image.getBoundingClientRect();
    const width = canvas.clientWidth;
    height = canvas.clientHeight;
    const density = Math.min(window.devicePixelRatio, 2, 2048 / Math.max(width, height));
    const bufferWidth = Math.round(width * density);
    const bufferHeight = Math.round(height * density);
    if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
      renderer.setSize(bufferWidth, bufferHeight, false);
    }
    camera.right = width / 2;
    camera.left = -width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();

    revealSize = Math.min(width * 0.65, height * 0.53);
    entrySize = source.width / 1.5;
    entryX = source.left + source.width / 2 - width / 2;
    entryY = height / 2 - (source.top - canvas.parentElement!.getBoundingClientRect().top + source.height / 2);
    targetX = target.left + target.width / 2 - width / 2;
    targetY = height / 2 - (target.top - image.parentElement!.getBoundingClientRect().top + target.height / 2);
    targetSize = target.width;
  }

  function render(progress: number) {
    const enter = smoothstep(progress, 0, 0.4);
    const open = smoothstep(progress, 0.23, 0.68);
    const unveil = smoothstep(progress, 0.58, 0.86);
    const settle = smoothstep(progress, 0.61, 0.91);
    const size = lerp(entrySize, revealSize, enter);
    const y = lerp(entryY, -height * 0.05, enter);
    product.scale.setScalar(size);
    product.position.x = lerp(entryX, 0, enter) + targetX * settle;
    product.position.y = lerp(y, targetY, settle);

    const pitch = lerp(1.05, 0.82, enter);
    const turn = lerp(-0.49, -0.26, enter);
    lid.rotation.set(pitch - open * 0.52, turn + open * 0.24, -open * 0.12);
    // Keep the lid in front of the photographic plane throughout the lift.
    lid.position.set(-open * 0.13, open * height / size, 1);
    tray.rotation.set(pitch - unveil * 0.19, turn - unveil * 0.2, 0);
    tray.position.y = -unveil * height / size - open * 0.07;
    tray.visible = unveil < 1;
    lid.visible = open < 1;

    const light = smoothstep(progress, 0.27, 0.5);
    inside.color.setScalar(lerp(0.06, 0.8, light));
    board.color.setScalar(lerp(0.09, 1, light));
    shadow.opacity = 0.88 * (1 - smoothstep(progress, 0.59, 0.72));
    cake.visible = open > 0;
    cake.material.color.setScalar(lerp(0.045, 1, light));
    cake.position.x = -0.04 * (1 - unveil);
    cake.position.y = -0.07 * open * (1 - unveil);
    cake.scale.setScalar(lerp(0.91, targetSize / size, settle));
    cake.rotation.z = Math.sin(settle * Math.PI) * 0.11;
    renderer.render(scene, camera);
  }

  function dispose() {
    scene.traverse(object => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      for (const material of [object.material].flat()) {
        material.map?.dispose();
        material.dispose();
      }
    });
    renderer.dispose();
  }

  return { resize, render, dispose };
}
