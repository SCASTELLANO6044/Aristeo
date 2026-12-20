import { CanvasTexture, SRGBColorSpace } from "three";

const cream = "#ffe6b9";
const tiles = [
  "M0 5H10 M5 0V10 M1.5 1.5L8.5 8.5 M1.5 8.5L8.5 1.5 M5 0a5 5 0 1 0 .01 0",
  "M0 0L3.33 10 6.66 0 10 10 M0 10L3.33 0 6.66 10 10 0",
  "M0 5H10 M0 5a4 4 0 0 0 8 0 M8 5a2 2 0 0 1 0 4 M2 0q-2 1 0 2.5t0 2.5 M5 0q-2 1 0 2.5t0 2.5 M8 0q-2 1 0 2.5t0 2.5",
  "M0 0q0 4 2.5 2V10 M7.5 10V2q2.5 2 2.5-2 M4.2 1V10 M5.8 1V10",
  "M0 0a5 5 0 0 0 10 0 M3.2 4.7L1 10 M5 5V10 M6.8 4.7L9 10",
  "M2 3a.7 .7 0 1 0 .01 0 M7 5a1.5 1.5 0 1 0 .01 0 M4 0a1.3 1.3 0 0 0 2.6 0 M8 2a.6 .6 0 1 0 .01 0 M1 10a1.5 1.5 0 0 1 3 0",
].map(path => new Path2D(path));

function paper(height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  paint(ctx);
  const pixels = ctx.getImageData(0, 0, canvas.width, height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const grain = (Math.random() - 0.5) * 17;
    pixels.data[i] += grain;
    pixels.data[i + 1] += grain;
    pixels.data[i + 2] += grain;
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function lidPrint(logo: HTMLImageElement) {
  return paper(1024, ctx => {
    ctx.drawImage(logo, 240, 240, 544, 544);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = cream;
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.globalCompositeOperation = "destination-over";
    const ink = ctx.createLinearGradient(0, 0, 940, 1024);
    ink.addColorStop(0, "#f96112");
    ink.addColorStop(0.55, "#db4405");
    ink.addColorStop(1, "#ad2f03");
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, 1024, 1024);
    ctx.globalCompositeOperation = "source-over";
    ctx.translate(512, 512);
    ctx.scale(4, 4);
    ctx.strokeStyle = cream;
    ctx.lineWidth = 0.32;
    for (let side = 0; side < 4; side++) {
      ctx.save();
      ctx.translate(-125, -125);
      ctx.strokeRect(0, 0, 240, 10);
      for (let tile = 0; tile < 24; tile++) {
        ctx.stroke(tiles[tile % tiles.length]);
        ctx.stroke(new Path2D("M10 0V10"));
        ctx.translate(10, 0);
      }
      ctx.restore();
      ctx.rotate(Math.PI / 2);
    }
  });
}

export function orangeBoard() {
  return paper(384, ctx => {
    const ink = ctx.createLinearGradient(0, 0, 0, 384);
    ink.addColorStop(0, "#d7470a");
    ink.addColorStop(0.42, "#ea5309");
    ink.addColorStop(1, "#bd3907");
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, 1024, 384);
  });
}

export function foldedPaper() {
  return paper(384, ctx => {
    const shade = ctx.createLinearGradient(0, 0, 0, 384);
    shade.addColorStop(0, "#ffe8c7");
    shade.addColorStop(0.7, "#f1c99b");
    shade.addColorStop(1, "#bc7740");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 1024, 384);
    const fold = ctx.createLinearGradient(0, 0, 1024, 0);
    fold.addColorStop(0, "#89320577");
    fold.addColorStop(0.16, "#89320500");
    fold.addColorStop(0.84, "#89320500");
    fold.addColorStop(1, "#89320577");
    ctx.fillStyle = fold;
    ctx.fillRect(0, 0, 1024, 384);
  });
}

export function sliceShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const footprint = new Path2D("M90 470 L210 90 Q370 100 475 279 Z");
  ctx.fillStyle = "#471803";
  ctx.filter = "blur(24px)";
  ctx.fill(footprint);
  ctx.filter = "blur(7px)";
  ctx.fill(footprint);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return map;
}

export function liner() {
  return paper(1024, ctx => {
    ctx.fillStyle = "#ffebcc";
    ctx.fillRect(0, 0, 1024, 1024);
    const shade = ctx.createLinearGradient(0, -512, 0, -382);
    shade.addColorStop(0, "#7d2c0580");
    shade.addColorStop(1, "#a6450200");
    ctx.translate(512, 512);
    for (let side = 0; side < 4; side++) {
      ctx.fillStyle = shade;
      ctx.fillRect(-512, -512, 1024, 512);
      ctx.rotate(Math.PI / 2);
    }
  });
}
