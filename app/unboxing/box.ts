import { Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, type Texture } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { foldedPaper, lidPrint, liner, orangeBoard, sliceShadow } from "./packaging";

export function makeBox(logo: HTMLImageElement) {
  const tray = new Group();
  const lid = new Group();
  const material = (map: Texture) => new MeshStandardMaterial({ map, roughness: 0.79 });
  const orange = material(orangeBoard());
  const print = material(lidPrint(logo));
  const inside = material(liner());
  const edge = new MeshStandardMaterial({ color: "#ffbc73" });
  const board = material(foldedPaper());

  const base = new Mesh(new RoundedBoxGeometry(1, 0.024, 1, 2, 0.007),
    [orange, orange, inside, orange, orange, orange]);
  base.position.y = -0.2;
  tray.add(base);

  const shadow = new MeshBasicMaterial({ map: sliceShadow(), transparent: true, depthWrite: false });
  const contact = new Mesh(new PlaneGeometry(0.97, 0.97), shadow);
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = -0.187;
  tray.add(contact);

  const cover = new Mesh(new RoundedBoxGeometry(1.05, 0.025, 1.05, 2, 0.009),
    [orange, orange, print, board, orange, orange]);
  cover.position.y = 0.221;
  lid.add(cover);

  for (let side = 0; side < 4; side++) {
    const angle = side * Math.PI / 2;
    const wall = new Mesh(new RoundedBoxGeometry(side % 2 ? 0.964 : 1, 0.39, 0.018, 2, 0.004),
      [orange, orange, edge, orange, orange, board]);
    wall.rotation.y = angle;
    wall.position.set(0.491 * Math.sin(angle), 0.005, 0.491 * Math.cos(angle));
    tray.add(wall);

    const lip = new Mesh(new RoundedBoxGeometry(side % 2 ? 1.014 : 1.05, 0.135, 0.018, 2, 0.004),
      [orange, orange, orange, edge, orange, board]);
    lip.rotation.y = angle;
    lip.position.set(0.516 * Math.sin(angle), 0.142, 0.516 * Math.cos(angle));
    lid.add(lip);
  }

  return { tray, lid, inside, board, shadow };
}
