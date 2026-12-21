import {
  Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Shape, ShapeGeometry, type Texture,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { foldedPaper, frontPrint, lidPrint, liner, sidePrint, sliceShadow } from "./packaging";

function frontFlap() {
  // ShapeGeometry uses the shape coordinates as UVs. Cut the notch in the
  // bottom edge of the unit square before scaling it to the flap dimensions.
  const flap = new Shape();
  flap.moveTo(0, 0);
  flap.lineTo(0.455, 0);
  flap.absellipse(0.5, 0, 0.045, 0.21, Math.PI, 0, true, 0);
  flap.lineTo(1, 0);
  flap.lineTo(1, 1);
  flap.lineTo(0, 1);
  flap.closePath();
  return new ShapeGeometry(flap).translate(-0.5, -0.5, 0).scale(1.012, 0.214, 1);
}

export function makeBox() {
  const tray = new Group();
  const lid = new Group();
  const material = (map: Texture) => new MeshStandardMaterial({ map, roughness: 0.79 });
  const side = material(sidePrint());
  const print = material(lidPrint());
  const inside = material(liner());
  const edge = new MeshStandardMaterial({ color: "#f7debd" });
  const board = material(foldedPaper());

  const base = new Mesh(new RoundedBoxGeometry(1.012, 0.012, 1.018, 2, 0.004),
    [edge, edge, inside, edge, edge, edge]);
  base.position.y = -0.111;
  tray.add(base);

  const shadow = new MeshBasicMaterial({ map: sliceShadow(), transparent: true, depthWrite: false });
  const contact = new Mesh(new PlaneGeometry(0.97, 0.97), shadow);
  contact.rotation.x = -Math.PI / 2;
  contact.position.y = -0.104;
  tray.add(contact);

  const cover = new Mesh(new RoundedBoxGeometry(1.012, 0.012, 1.014, 2, 0.004),
    [edge, edge, print, board, edge, edge]);
  cover.position.y = 0.111;
  lid.add(cover);

  const front = new Mesh(frontFlap(), material(frontPrint()));
  front.position.z = 0.506;
  lid.add(front);

  for (const sign of [-1, 1]) {
    const wall = new Mesh(new RoundedBoxGeometry(1, 0.21, 0.012, 2, 0.004),
      [edge, edge, edge, edge, side, board]);
    wall.rotation.y = sign * Math.PI / 2;
    wall.position.x = sign * 0.494;
    tray.add(wall);
  }
  const back = new Mesh(new RoundedBoxGeometry(0.976, 0.21, 0.012, 2, 0.004), board);
  back.position.z = -0.494;
  tray.add(back);

  return { tray, lid, inside, board, shadow };
}
