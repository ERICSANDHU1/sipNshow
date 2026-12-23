import { CanvasTexture, SRGBColorSpace } from "three";
import { campaigns } from "@/data/experience";

export function print(face: string, variant = 0) {
  const surface = document.createElement("canvas");
  const c = surface.getContext("2d")!;
  const w = (surface.width = 512);
  const h = (surface.height = face === "seed" ? 560 : 1188);
  const ink = "#082d55";
  const [, name, slug, base, accent] = campaigns[variant];
  const ad = face === "ad";
  c.fillStyle = ad ? base : face === "seed" ? "#b7e4ff" : "#faf7eb";
  c.fillRect(0, 0, w, h);
  function label(
    text: string,
    y: number,
    size: number,
    color = ink,
    weight = 700,
  ) {
    c.fillStyle = color;
    c.textAlign = "center";
    c.font = weight + " " + size + "px Arial";
    c.fillText(text, 256, y, 458);
  }
  function disc(x: number, y: number, r: number, color: string) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  if (face === "front") {
    c.save();
    c.translate(176, 93);
    c.scale(4, 4);
    c.fillStyle = "#04bab6";
    c.fill(new Path2D("M20 0 1 11v23l19 11V34l-10-6V17l10-6Z"));
    c.fillStyle = "#1687ef";
    c.fill(new Path2D("M20 56l19-11V22L20 11v11l10 6v11l-10 6ZM25 3v9l8 5V8Z"));
    c.restore();
    label("sipnshow", 425, 96);
    label("PACKAGED DRINKING WATER", 493, 25);
    ["#bce6ff", "#83c8fb", "#3a9be4", "#1269b8", "#082d55"].forEach(
      (color, i) => {
        const y = 725 + i * 61;
        c.beginPath();
        c.moveTo(0, y);
        c.bezierCurveTo(210, y + 130, 320, y - 215, 512, y - 89);
        c.lineTo(512, h);
        c.lineTo(0, h);
        c.fillStyle = color;
        c.fill();
      },
    );
    label("SIP. SHOW. SCAN. GROW.", 1030, 28, "#f8f5e8");
    label("500 ml", 1122, 54, "#f8f5e8");
  } else if (ad) {
    label("SAMPLE CAMPAIGN", 83, 27, accent);
    label(name, 284, 140, accent, 900);
    label(slug, 350, 30, accent);
    c.save();
    c.translate(256, 686);
    c.rotate(-0.42);
    c.strokeStyle = accent;
    c.lineWidth = 12;
    for (let i = 0; i < 12; i++) {
      c.beginPath();
      if (variant === 0) c.roundRect(-225, i * 36 - 218, 450, 18, 10);
      if (variant === 1) {
        c.rotate(Math.PI / 6);
        c.ellipse(0, 128, 54, 103, 0, 0, Math.PI * 2);
      }
      if (variant === 2) {
        c.rotate(0.125);
        c.rect(-170, -170, 340, 340);
      }
      if (variant === 3)
        c.ellipse(0, 0, 225, 25 + i * 18, i * 0.15, 0, Math.PI * 2);
      c.stroke();
    }
    c.restore();
    label("sipnshow", 1115, 52, accent);
  } else if (face === "qr") {
    label("SCAN", 185, 112);
    label("TO DISCOVER", 251, 46);
    // Decorative finder pattern only; no external campaign URL.
    for (let x = 0; x < 25; x++)
      for (let y = 0; y < 25; y++) {
        const a = x < 7 ? x : x - 18,
          b = y < 7 ? y : y - 18;
        const d = Math.max(Math.abs(a - 3), Math.abs(b - 3));
        const finder = d <= 3 && (x < 7 || y < 7);
        if (finder ? d !== 2 : Math.sin(413 * x + 731 * y + x * y) > 0) {
          c.fillStyle = ink;
          c.fillRect(56 + x * 16, 366 + y * 16, 16, 16);
        }
      }
    label("SAMPLE CODE", 850, 30);
    label("sipnshow", 1115, 52);
  } else if (face === "seed") {
    disc(256, 176, 116, ink);
    label("01", 211, 95, "#b7e4ff");
    label("SEEDS", 405, 90);
    label("REMOVE TO PLANT", 482, 32);
  } else {
    label("sipnshow", 117, 72);
    label("DRINKING WATER", 191, 36);
    [
      "500 ml",
      "Gable-top carton",
      "Resealable cap",
      "Seed pouch below",
    ].forEach((t, i) => {
      c.fillStyle = ink;
      c.fillRect(45, 270 + i * 115, 422, 3);
      label(t, 340 + i * 115, 35);
    });
  }
  for (let i = 0; i < 46000; i++) {
    c.fillStyle = i % 2 ? "#ffffff12" : "#0000000e";
    c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
  }
  const edge = c.createLinearGradient(0, 0, w, 0);
  edge.addColorStop(0, "#493f303a");
  edge.addColorStop(0.012, "#ffffff30");
  edge.addColorStop(0.035, "#ffffff00");
  edge.addColorStop(0.97, "#00000000");
  edge.addColorStop(1, "#30221633");
  c.fillStyle = edge;
  c.fillRect(0, 0, w, h);
  const texture = new CanvasTexture(surface);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
