import { CanvasTexture, SRGBColorSpace } from "three";

// Illustrative campaign editions, not customer logos or live offers.
export const editions = [
  ["#f5b7d9", "#652167", "#fe5929", "BLOOM", "FLOWER MARKET"],
  ["#1335ae", "#adeaff", "#597aff", "PACE", "RUN CLUB"],
  ["#ff6028", "#49182c", "#ffcf42", "ZEST", "SUMMER SOCIAL"],
  ["#faf8ee", "#062c5a", "#00aaa7", "sipnshow", "Pay less drink more"],
  ["#192d66", "#c5ebff", "#5ba8ff", "ROOTS", "GARDEN CLUB"],
  ["#b69bfe", "#231641", "#ff582d", "ECHO", "MUSIC FESTIVAL"],
  ["#f6dc85", "#622419", "#d76b31", "DAWN", "COFFEE CLUB"],
] as const;

export type Artwork = {
  line: string;
  colour: string;
  image: HTMLImageElement | null;
};
export function printPanel(index: number, side: boolean, artwork?: Artwork) {
  const [paper, ink, accent, brand, caption] = editions[index];
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1280;
  const c = canvas.getContext("2d")!;
  function label(
    text: string,
    y: number,
    size: number,
    color: string = ink,
    font = "Arial",
  ) {
    c.fillStyle = color;
    c.textAlign = "center";
    c.font = "900 " + size + "px " + font;
    c.fillText(text, 256, y, 456);
  }
  function circle(x: number, y: number, r: number, color: string) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  function symbol(x: number, y: number, scale: number) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.fillStyle = "#00aaa7";
    c.fill(new Path2D("M20 0 1 11v23l19 11V34l-10-6V17l10-6Z"));
    c.fillStyle = "#0864b3";
    c.fill(new Path2D("M20 56l19-11V22L20 11v11l10 6v11l-10 6ZM25 3v9l8 5V8Z"));
    c.restore();
  }
  c.fillStyle = paper;
  c.fillRect(0, 0, 512, 1280);
  if (artwork) {
    const { image, line, colour } = artwork;
    label("sipnshow", 116, 60);
    c.fillStyle = colour;
    c.fillRect(42, 162, 428, 3);
    if (image) {
      const ratio = Math.min(
        384 / image.naturalWidth,
        320 / image.naturalHeight,
      );
      const w = ratio * image.naturalWidth,
        h = ratio * image.naturalHeight;
      c.drawImage(image, (512 - w) / 2, 399 - h / 2, w, h);
    } else symbol(176, 263, 4);
    const rows: string[] = [];
    let rest = line.trim();
    while (rest) {
      const gap = rest.lastIndexOf(" ", 12);
      const cut = rest.length <= 12 ? rest.length : gap > 5 ? gap : 12;
      rows.push(rest.slice(0, cut));
      rest = rest.slice(cut).trim();
    }
    const pitch = Math.min(106, 440 / Math.max(rows.length, 1));
    rows.forEach((row, i) =>
      label(
        row,
        805 + (i - (rows.length - 1) / 2) * pitch,
        pitch * 0.95,
        colour,
      ),
    );
    c.fillStyle = colour;
    // Keep the wave print below the campaign copy and above the volume mark.
    c.save();
    for (let i = 0; i < 3; i++) {
      c.globalAlpha = 0.14 + i * 0.15;
      const y = 1050 + i * 24;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(180, y + 104, 330, y - 104, 512, y);
      c.lineTo(512, 1140);
      c.lineTo(0, 1140);
      c.fill();
    }
    c.restore();
  } else if (side) {
    label("sipnshow", 110, 72);
    c.fillStyle = ink;
    c.fillRect(38, 165, 436, 4);
    ["SIP.", "SCAN.", "GROW."].forEach((word, i) =>
      label(word, 370 + i * 147, 134),
    );
    label("Your campaign here", 820, 39);
    if (index !== 3) symbol(179, 900, 3.85);
  } else if (index === 3) {
    symbol(147, 105, 5.45);
    label(brand, 523, 103);
    label(caption, 590, 36);
    // Layered water lines wrap the lower panel.
    for (let i = 0; i < 10; i++) {
      c.fillStyle = [
        "#aae7ea",
        "#50d6cc",
        "#00aaa7",
        "#007eab",
        "#0b518d",
        "#062c5a",
      ][Math.min(i, 5)];
      c.beginPath();
      c.moveTo(0, 1280);
      for (let x = 0; x <= 512; x += 4)
        c.lineTo(x, 825 + i * 61 + Math.sin(x / 107 + i * 0.66) * 60);
      c.lineTo(512, 1280);
      c.fill();
    }
  } else {
    label("sipnshow", 105, 52);
    label(brand, 350, 198, ink, "Impact, Arial Black, sans-serif");
    label(caption, 420, 39);
    c.save();
    c.translate(256, 804);
    if (index === 2 || index === 6) {
      circle(0, 0, 302, accent);
      for (let i = 0; i < 10; i++) {
        c.rotate(Math.PI / 5);
        c.fillStyle = index === 2 ? "#fff2bc" : ink;
        c.beginPath();
        c.moveTo(0, 0);
        c.arc(0, 0, 271, 0.02, 0.6);
        c.fill();
      }
      circle(0, 0, 55, paper);
    } else if (index === 0 || index === 4) {
      for (let j = 0; j < 3; j++) {
        c.save();
        c.translate([0, -222, 210][j], [-110, 175, 218][j]);
        c.scale(j ? 0.68 : 1, j ? 0.68 : 1);
        for (let i = 0; i < 12; i++) {
          c.rotate(Math.PI / 6);
          c.fillStyle = j ? ink : accent;
          c.beginPath();
          c.ellipse(0, 135, 51, 133, 0, 0, 2 * Math.PI);
          c.fill();
        }
        circle(0, 0, 76, j ? accent : ink);
        c.restore();
      }
    } else {
      c.scale(0.87, 0.79);
      c.rotate(-0.43);
      for (let i = 0; i < 16; i++) {
        c.strokeStyle = i % 3 ? ink : accent;
        c.lineWidth = 24;
        c.beginPath();
        c.ellipse(0, 0, 40 + i * 27, 260 - i * 8, i * 0.13, 0, 2 * Math.PI);
        c.stroke();
      }
    }
    c.restore();
  }
  const bottom = index === 3 && !side && !artwork ? paper : ink;
  label("PACKAGED DRINKING WATER", 1178, 25, bottom);
  label("500 ml", 1240, 40, bottom);
  // Scored paper edges and subtle ink variation at print resolution.
  const fold = c.createLinearGradient(0, 0, 512, 0);
  for (const [x, shade] of [
    [0, "#36221752"],
    [0.009, "#ffffff4a"],
    [0.035, "#ffffff08"],
    [0.68, "#ffffff00"],
    [0.96, "#23150408"],
    [0.99, "#241d1633"],
    [1, "#ffffff52"],
  ] as const)
    fold.addColorStop(x, shade);
  c.fillStyle = fold;
  c.fillRect(0, 0, 512, 1280);
  const crease = c.createLinearGradient(0, 0, 0, 1280);
  crease.addColorStop(0, "#26160647");
  crease.addColorStop(0.008, "#ffffff30");
  crease.addColorStop(0.06, "#ffffff03");
  crease.addColorStop(0.91, "#17130400");
  crease.addColorStop(0.987, "#231a103a");
  crease.addColorStop(0.991, "#ffffff3b");
  crease.addColorStop(1, "#19150960");
  c.fillStyle = crease;
  c.fillRect(0, 0, 512, 1280);
  const pixels = c.getImageData(0, 0, 512, 1280);
  let seed = 71;
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = (seed >>> 28) - 7;
    for (let channel = 0; channel < 3; channel++)
      pixels.data[i + channel] += noise;
  }
  c.putImageData(pixels, 0, 0);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function detailArt(kind: "seed" | "code") {
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = kind === "seed" ? 600 : 480;
  const c = canvas.getContext("2d")!;
  c.fillStyle = kind === "seed" ? "#b8e5ff" : "#ffffff";
  c.fillRect(0, 0, 480, canvas.height);
  c.fillStyle = "#082d55";
  if (kind === "seed") {
    c.textAlign = "center";
    c.font = "bold 46px Arial";
    c.fillText("sipnshow", 240, 105);
    c.fill(
      new Path2D(
        "M232 360 Q240 225 105 219 Q110 344 232 321 L232 366 H251 L251 290 Q376 291 389 145 Q236 149 237 292 Z",
      ),
    );
    c.font = "900 78px Arial";
    c.fillText("PLANT ME", 240, 472, 416);
    c.font = "bold 26px Arial";
    c.fillText("SEED PACKET", 240, 526);
    for (let i = 0; i < 480; i += 14) {
      c.fillRect(i, 0, 6, 36);
      c.fillRect(i, 564, 6, 36);
    }
  } else {
    // A pictogram rather than a working campaign destination.
    for (const [x, y] of [
      [40, 40],
      [280, 40],
      [40, 280],
    ]) {
      c.fillRect(x, y, 160, 160);
      c.clearRect(x + 32, y + 32, 96, 96);
      c.fillRect(x + 56, y + 56, 48, 48);
    }
    for (const [x, y, w, h] of [
      [280, 280, 56, 56],
      [384, 280, 56, 104],
      [280, 384, 104, 56],
      [224, 224, 42, 42],
      [400, 400, 40, 40],
    ])
      c.fillRect(x, y, w, h);
    c.globalCompositeOperation = "destination-over";
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 480, 480);
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
