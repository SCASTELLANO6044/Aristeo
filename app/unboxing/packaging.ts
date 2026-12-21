import { CanvasTexture, SRGBColorSpace } from "three";
import { sidePattern } from "./sidePattern";
import { wordmark } from "./wordmark";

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

function printName(ctx: CanvasRenderingContext2D, width: number, y: number) {
  ctx.save();
  ctx.translate(512 - width / 2, y - width * 0.11);
  ctx.scale(width / 500, width * 0.0022);
  ctx.fillStyle = "#992e1d";
  ctx.fill(wordmark, "evenodd");
  ctx.restore();
}

export function lidPrint() {
  return paper(1024, ctx => {
    const stock = ctx.createLinearGradient(0, 0, 1024, 850);
    stock.addColorStop(0, "#edd7be");
    stock.addColorStop(0.6, "#e9cfae");
    stock.addColorStop(1, "#dbbb9a");
    ctx.fillStyle = stock;
    ctx.fillRect(0, 0, 1024, 1024);

    // Low-contrast rings printed near the edges of the cream lid.
    for (const [x, y, radius] of [[85, 760, 155], [465, 80, 135], [904, 805, 184]]) {
      const ring = ctx.createRadialGradient(x, y, radius * 0.76, x, y, radius);
      ring.addColorStop(0, "#a0663700");
      ring.addColorStop(0.55, "#a0663714");
      ring.addColorStop(1, "#a0663700");
      ctx.fillStyle = ring;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    printName(ctx, 590, 502);
  });
}

export function frontPrint() {
  return paper(216, ctx => {
    const stock = ctx.createLinearGradient(0, 0, 0, 216);
    stock.addColorStop(0, "#fff3da");
    stock.addColorStop(0.07, "#fee9d0");
    stock.addColorStop(0.95, "#ebd4ba");
    stock.addColorStop(1, "#b18d71");
    ctx.fillStyle = stock;
    ctx.fillRect(0, 0, 1024, 216);
    printName(ctx, 260, 86);
  });
}

export function sidePrint() {
  return paper(216, ctx => {
    const ink = ctx.createLinearGradient(0, 0, 0, 216);
    ink.addColorStop(0, "#8c281c");
    ink.addColorStop(0.1, "#b73721");
    ink.addColorStop(1, "#912719");
    ctx.fillStyle = ink;
    ctx.fillRect(0, 0, 1024, 216);
    ctx.scale(10.24, 10.8);
    ctx.strokeStyle = "#ffb987";
    ctx.lineWidth = 0.38;
    ctx.stroke(new Path2D("M0 10H100"));
    for (const { upper, lower } of sidePattern(10)) {
      ctx.stroke(new Path2D("M0 0V20"));
      ctx.stroke(new Path2D(upper));
      ctx.translate(0, 10);
      ctx.stroke(new Path2D(lower));
      ctx.translate(10, -10);
    }
  });
}

export function foldedPaper() {
  return paper(216, ctx => {
    const shade = ctx.createLinearGradient(0, 0, 0, 216);
    shade.addColorStop(0, "#fff6eb");
    shade.addColorStop(0.7, "#f4e3d1");
    shade.addColorStop(1, "#be9576");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 1024, 216);
    const fold = ctx.createLinearGradient(0, 0, 1024, 0);
    fold.addColorStop(0, "#89320577");
    fold.addColorStop(0.16, "#89320500");
    fold.addColorStop(0.84, "#89320500");
    fold.addColorStop(1, "#89320577");
    ctx.fillStyle = fold;
    ctx.fillRect(0, 0, 1024, 216);
  });
}

export function sliceShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const footprint = new Path2D("M146 464 L176 87 Q329 105 451 284 Z");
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
    ctx.fillStyle = "#fff6e8";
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
