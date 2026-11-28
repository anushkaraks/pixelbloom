import { CATALOG_BY_ID, RIBBON_BY_ID, WRAPPING_BY_ID } from "../data/catalog";

import { BouquetState } from "../types/bouquet";

export interface ExportOptions {

  background: "transparent" | "cream";

  scale: 1 | 2 | 3;

}

const BASE_SPRITE_SIZE = 74;

function loadImage(src: string): Promise<HTMLImageElement> {

  return new Promise((resolve, reject) => {

    const img = new Image();

    img.crossOrigin = "anonymous";

    img.onload = () => resolve(img);

    img.onerror = () => reject(new Error(`Failed to load sprite: ${src}`));

    img.src = src;

  });

}

function drawSparkle(

  ctx: CanvasRenderingContext2D,

  x: number,

  y: number,

  s: number,

) {

  ctx.save();

  ctx.translate(x, y);

  ctx.scale(s, s);

  ctx.beginPath();

  ctx.moveTo(0, -9);

  ctx.lineTo(2.2, -2.2);

  ctx.lineTo(9, 0);

  ctx.lineTo(2.2, 2.2);

  ctx.lineTo(0, 9);

  ctx.lineTo(-2.2, 2.2);

  ctx.lineTo(-9, 0);

  ctx.lineTo(-2.2, -2.2);

  ctx.closePath();

  ctx.fillStyle = "#F3CE68";

  ctx.strokeStyle = "#C99C3B";

  ctx.lineWidth = 1;

  ctx.fill();

  ctx.stroke();

  ctx.restore();

}

function drawHeart(

  ctx: CanvasRenderingContext2D,

  x: number,

  y: number,

  rotDeg: number,

  s: number,

) {

  ctx.save();

  ctx.translate(x, y);

  ctx.rotate((rotDeg * Math.PI) / 180);

  ctx.scale(s, s);

  ctx.beginPath();

  ctx.moveTo(0, 6);

  ctx.bezierCurveTo(-10, -2, -10, -10, -4, -10);

  ctx.bezierCurveTo(-1, -10, 0, -7, 0, -6);

  ctx.bezierCurveTo(0, -7, 1, -10, 4, -10);

  ctx.bezierCurveTo(10, -10, 10, -2, 0, 6);

  ctx.closePath();

  ctx.fillStyle = "#E899AB";

  ctx.strokeStyle = "#B45E73";

  ctx.lineWidth = 1.3;

  ctx.fill();

  ctx.stroke();

  ctx.restore();

}

function drawStar(

  ctx: CanvasRenderingContext2D,

  x: number,

  y: number,

  s: number,

) {

  ctx.save();

  ctx.translate(x, y);

  ctx.scale(s, s);

  const pts = [

    [0, -8],

    [2.4, -2.6],

    [8, -2.6],

    [3.5, 1.2],

    [5.2, 7],

    [0, 3.6],

    [-5.2, 7],

    [-3.5, 1.2],

    [-8, -2.6],

    [-2.4, -2.6],

  ];

  ctx.beginPath();

  pts.forEach(([px, py], i) =>

    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py),

  );

  ctx.closePath();

  ctx.fillStyle = "#F7DF8D";

  ctx.strokeStyle = "#C4A046";

  ctx.lineWidth = 1.1;

  ctx.fill();

  ctx.stroke();

  ctx.restore();

}

function createRibbonPattern(

  ctx: CanvasRenderingContext2D,

  bowStyle: BouquetState["bowStyle"],

  ribbon: { main: string; light: string; dark: string },

): CanvasPattern | string {

  if (bowStyle === "simple" || bowStyle === "satin") {

    return ribbon.main;

  }

  const tile = document.createElement("canvas");

  const tileCtx = tile.getContext("2d");

  if (!tileCtx) return ribbon.main;

  if (bowStyle === "gingham") {

    tile.width = 10;

    tile.height = 10;

    tileCtx.fillStyle = ribbon.light;

    tileCtx.fillRect(0, 0, 10, 10);

    tileCtx.fillStyle = ribbon.main;

    tileCtx.globalAlpha = 0.65;

    tileCtx.fillRect(0, 0, 5, 10);

    tileCtx.fillRect(0, 0, 10, 5);

    tileCtx.fillStyle = ribbon.dark;

    tileCtx.globalAlpha = 0.35;

    tileCtx.fillRect(0, 0, 5, 5);

    tileCtx.globalAlpha = 1;

  } else if (bowStyle === "striped") {

    tile.width = 8;

    tile.height = 8;

    tileCtx.fillStyle = ribbon.main;

    tileCtx.fillRect(0, 0, 8, 8);

    tileCtx.fillStyle = ribbon.light;

    tileCtx.globalAlpha = 0.75;

    tileCtx.fillRect(0, 0, 3, 8);

    tileCtx.globalAlpha = 1;

  }

  const pattern = ctx.createPattern(tile, "repeat");

  if (pattern && bowStyle === "striped") {

    pattern.setTransform(new DOMMatrix().rotate(35));

  }

  return pattern ?? ribbon.main;

}

/**
 * Render the complete bouquet (smooth vector wrapping + ribbon + nearest-neighbour pixel flowers)
 * to a high-resolution PNG and trigger download.
 */

export async function exportBouquetPng(

  bouquet: BouquetState,

  options: ExportOptions,

): Promise<void> {

  const width = 500 * options.scale;

  const height = 560 * options.scale;

  const canvas = document.createElement("canvas");

  canvas.width = width;

  canvas.height = height;

  const ctx = canvas.getContext("2d");

  if (!ctx) throw new Error("Could not initialize 2D export context.");

  if (options.background === "cream") {

    ctx.fillStyle = "#FCF9F2";

    ctx.fillRect(0, 0, width, height);

  } else {

    ctx.clearRect(0, 0, width, height);

  }

  // Bouquet centered with room for a personal note beneath it.*

  ctx.save();

  ctx.scale(options.scale, options.scale);

  ctx.translate(250, 250);

  const wrap = WRAPPING_BY_ID[bouquet.wrapping] ?? WRAPPING_BY_ID.blush;

  const ribbon = RIBBON_BY_ID[bouquet.ribbonColor] ?? RIBBON_BY_ID.rose;

  // Ground shadow*

  ctx.save();

  ctx.beginPath();

  ctx.ellipse(0, 146, 84, 14, 0, 0, Math.PI * 2);

  ctx.fillStyle = "rgba(232, 220, 203, 0.75)";

  ctx.fill();

  ctx.restore();

  // Extra foliage behind paper*

  if (bouquet.decorations.extraFoliage) {

    ctx.save();

    ctx.fillStyle = "#88A98B";

    ctx.strokeStyle = "#597A5C";

    ctx.lineWidth = 1.4;

    ctx.beginPath();

    ctx.moveTo(-68, -64);

    ctx.quadraticCurveTo(-112, -96, -116, -128);

    ctx.quadraticCurveTo(-84, -112, -58, -76);

    ctx.closePath();

    ctx.fill();

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(68, -64);

    ctx.quadraticCurveTo(112, -96, 116, -128);

    ctx.quadraticCurveTo(84, -112, 58, -76);

    ctx.closePath();

    ctx.fill();

    ctx.stroke();

    ctx.restore();

  }

  // Wrapping back cone*

  ctx.save();

  ctx.shadowColor = "rgba(92, 71, 59, 0.1)";

  ctx.shadowBlur = 10;

  ctx.shadowOffsetY = 5;

  ctx.beginPath();

  ctx.moveTo(-92, -42);

  ctx.quadraticCurveTo(-96, -62, -76, -68);

  ctx.lineTo(0, -58);

  ctx.lineTo(76, -68);

  ctx.quadraticCurveTo(96, -62, 92, -42);

  ctx.lineTo(56, 128);

  ctx.quadraticCurveTo(0, 136, -56, 128);

  ctx.closePath();

  ctx.fillStyle = wrap.paperInner;

  ctx.fill();

  ctx.shadowColor = "transparent";

  ctx.strokeStyle = wrap.stroke;

  ctx.lineWidth = 2.2;

  ctx.lineJoin = "round";

  ctx.stroke();

  ctx.restore();

  // Baby's breath accents*

  if (bouquet.decorations.babysBreath) {

    const pts = [

      [-68, -96],

      [-76, -74],

      [68, -94],

      [76, -72],

      [-26, -142],

      [28, -140],

      [0, -68],

    ];

    for (const [bx, by] of pts) {

      ctx.save();

      ctx.translate(bx, by);

      ctx.fillStyle = "#FFFDF8";

      ctx.strokeStyle = "#D5C8B8";

      ctx.lineWidth = 1;

      for (const [cx, cy, r] of [

        [0, 0, 4.2],

        [-5, 3, 3.2],

        [5, 2, 3],

      ]) {

        ctx.beginPath();

        ctx.arc(cx, cy, r, 0, Math.PI * 2);

        ctx.fill();

        ctx.stroke();

      }

      ctx.beginPath();

      ctx.arc(0, 0, 1.2, 0, Math.PI * 2);

      ctx.fillStyle = "#E8CA7A";

      ctx.fill();

      ctx.restore();

    }

  }

  // Pixel-art flowers with nearest-neighbour scaling*

  const sorted = [...bouquet.items].sort((a, b) => a.zIndex - b.zIndex);

  const loadedSprites = await Promise.all(

    sorted.map(async (item) => {

      const spec = CATALOG_BY_ID[item.catalogId];

      const variant = spec?.variants[item.variantIndex] ?? spec?.variants[0];

      if (!variant) return null;

      const img = await loadImage(variant.spritePath);

      return { item, img };

    }),

  );

  for (const entry of loadedSprites) {

    if (!entry) continue;

    const { item, img } = entry;

    const size = BASE_SPRITE_SIZE * item.scale;

    ctx.save();

    ctx.translate(item.x, item.y);

    ctx.rotate((item.rotation * Math.PI) / 180);

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(img, -size / 2, -size / 2, size, size);

    ctx.restore();

  }

  // Wrapping front overlapping folds*

  ctx.save();

  ctx.lineWidth = 2.2;

  ctx.lineJoin = "round";

  ctx.strokeStyle = wrap.stroke;

  // Left flap*

  ctx.beginPath();

  ctx.moveTo(-88, -26);

  ctx.quadraticCurveTo(-44, -8, 12, 36);

  ctx.lineTo(44, 128);

  ctx.quadraticCurveTo(0, 135, -48, 128);

  ctx.closePath();

  ctx.fillStyle = wrap.paperMain;

  ctx.fill();

  ctx.stroke();

  // Right flap*

  ctx.beginPath();

  ctx.moveTo(88, -26);

  ctx.quadraticCurveTo(42, -6, -10, 40);

  ctx.lineTo(-46, 128);

  ctx.quadraticCurveTo(0, 136, 48, 128);

  ctx.closePath();

  ctx.fillStyle = wrap.paperFold;

  ctx.fill();

  ctx.stroke();

  ctx.restore();

  // Ribbon & Bow*

  ctx.save();

  ctx.translate(0, 56);

  const bowFill = createRibbonPattern(ctx, bouquet.bowStyle, ribbon);

  const drawRibbonShape = (path: Path2D) => {

    ctx.save();

    ctx.fillStyle = bowFill;

    ctx.strokeStyle = ribbon.dark;

    ctx.lineWidth = 1.8;

    ctx.lineJoin = "round";

    ctx.fill(path);

    ctx.stroke(path);

    ctx.restore();

  };

  // Neck wrap band*

  const band = new Path2D();

  band.moveTo(-52, -6);

  band.quadraticCurveTo(0, 4, 52, -6);

  band.lineTo(49, 9);

  band.quadraticCurveTo(0, 18, -49, 9);

  band.closePath();

  drawRibbonShape(band);

  // Left flowing tail*

  const leftTail = new Path2D();

  leftTail.moveTo(-6, 8);

  leftTail.quadraticCurveTo(-24, 34, -34, 62);

  leftTail.lineTo(-20, 56);

  leftTail.lineTo(-12, 66);

  leftTail.quadraticCurveTo(-6, 36, -2, 10);

  leftTail.closePath();

  drawRibbonShape(leftTail);

  // Right flowing tail*

  const rightTail = new Path2D();

  rightTail.moveTo(6, 8);

  rightTail.quadraticCurveTo(24, 34, 34, 62);

  rightTail.lineTo(20, 56);

  rightTail.lineTo(12, 66);

  rightTail.quadraticCurveTo(6, 36, 2, 10);

  rightTail.closePath();

  drawRibbonShape(rightTail);

  // Bow loops*

  if (bouquet.bowStyle !== "simple") {

    const leftLoop = new Path2D();

    leftLoop.moveTo(-4, -1);

    leftLoop.bezierCurveTo(-26, -24, -52, -16, -48, 4);

    leftLoop.bezierCurveTo(-45, 20, -20, 18, -4, 6);

    leftLoop.closePath();

    drawRibbonShape(leftLoop);

    const rightLoop = new Path2D();

    rightLoop.moveTo(4, -1);

    rightLoop.bezierCurveTo(26, -24, 52, -16, 48, 4);

    rightLoop.bezierCurveTo(45, 20, 20, 18, 4, 6);

    rightLoop.closePath();

    drawRibbonShape(rightLoop);

    // Inner loop creases*

    ctx.beginPath();

    ctx.moveTo(-10, 2);

    ctx.quadraticCurveTo(-26, -4, -34, 2);

    ctx.moveTo(10, 2);

    ctx.quadraticCurveTo(26, -4, 34, 2);

    ctx.strokeStyle = ribbon.dark;

    ctx.lineWidth = 1.4;

    ctx.lineCap = "round";

    ctx.globalAlpha = 0.6;

    ctx.stroke();

    ctx.globalAlpha = 1;

    // Satin highlights*

    if (bouquet.bowStyle === "satin") {

      ctx.beginPath();

      ctx.moveTo(-16, -9);

      ctx.quadraticCurveTo(-28, -11, -36, -4);

      ctx.moveTo(16, -9);

      ctx.quadraticCurveTo(28, -11, 36, -4);

      ctx.strokeStyle = ribbon.light;

      ctx.lineWidth = 2.2;

      ctx.lineCap = "round";

      ctx.globalAlpha = 0.7;

      ctx.stroke();

      ctx.globalAlpha = 1;

    }

  }

  // Center knot*

  ctx.fillStyle = ribbon.main;

  ctx.strokeStyle = ribbon.dark;

  ctx.lineWidth = 1.9;

  ctx.beginPath();

  ctx.roundRect(-9, -6, 18, 16, 6);

  ctx.fill();

  ctx.stroke();

  // Satin knot highlight*

  if (bouquet.bowStyle === "satin") {

    ctx.beginPath();

    ctx.ellipse(-2, -1, 3, 2, 0, 0, Math.PI * 2);

    ctx.fillStyle = ribbon.light;

    ctx.globalAlpha = 0.65;

    ctx.fill();

    ctx.globalAlpha = 1;

  }

  ctx.restore();

  // Decorations*

  if (bouquet.decorations.sparkles) {

    drawSparkle(ctx, -118, -148, 1);

    drawSparkle(ctx, 122, -138, 0.9);

    drawSparkle(ctx, -134, -46, 0.75);

    drawSparkle(ctx, 132, -32, 0.85);

    drawSparkle(ctx, 8, -206, 0.85);

  }

  if (bouquet.decorations.hearts) {

    drawHeart(ctx, -92, -192, -12, 0.85);

    drawHeart(ctx, 96, -178, 14, 0.75);

    drawHeart(ctx, -126, 12, -8, 0.7);

  }

  if (bouquet.decorations.stars) {

    drawStar(ctx, -142, -108, 0.8);

    drawStar(ctx, 142, -158, 0.9);

    drawStar(ctx, 114, 24, 0.75);

  }

  ctx.restore();

  // Personal note card, rendered as smooth typography beneath the bouquet.*

  const note = (bouquet.note || "").trim();

  if (note) {

    const nctx = canvas.getContext("2d");

    if (nctx) {

      nctx.save();

      nctx.scale(options.scale, options.scale);

      nctx.textAlign = "center";

      nctx.fillStyle = "#D9C8B5";

      nctx.fillRect(190, 440, 120, 1);

      nctx.font = "15px Georgia, serif";

      nctx.fillStyle = "#8A6E68";

      const maxWidth = 420;

      const words = note.split(/\s+/);

      const lines: string[] = [];

      let line = "";

      for (const word of words) {

        const candidate = line ? `${line} ${word}` : word;

        if (nctx.measureText(candidate).width > maxWidth && line) {

          lines.push(line);

          line = word;

        } else line = candidate;

      }

      if (line) lines.push(line);

      lines

        .slice(0, 4)

        .forEach((text, index) => nctx.fillText(text, 250, 466 + index * 21));

      nctx.restore();

    }

  }

  const dataUrl = canvas.toDataURL("image/png");

  const link = document.createElement("a");

  const safeName = (bouquet.name || "pixelbloom-bouquet")

    .toLowerCase()

    .replace(/[^a-z0-9]+/g, "-")

    .replace(/^-|-$/g, "");

  link.download = `${safeName || "pixelbloom-bouquet"}.png`;

  link.href = dataUrl;

  link.click();

}
