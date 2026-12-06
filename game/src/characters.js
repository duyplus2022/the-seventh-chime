// Characters of Vellmere: Maren Voss, Master Barnaby and Harbor-Keeper Orin.
// Each is drawn by silhouette first — coat, cap, robe, oilskin — then face.
// Portraits reuse the same shapes for the dialogue box.

import { ellipse } from './util.js';

export function drawMaren(ctx, x, y, s, facing, walking, t) {
  const bob = walking ? Math.sin(t * 9) * 2 * s : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing * s, s);
  // Coat
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath();
  ctx.moveTo(-16, 8);
  ctx.quadraticCurveTo(-20, -28, -8, -34);
  ctx.lineTo(8, -34);
  ctx.quadraticCurveTo(20, -28, 16, 8);
  ctx.lineTo(10, 8);
  ctx.lineTo(8, -6);
  ctx.lineTo(-8, -6);
  ctx.lineTo(-10, 8);
  ctx.closePath();
  ctx.fill();
  // Orange scarf / collar
  ctx.fillStyle = '#d98a3d';
  ctx.beginPath();
  ctx.moveTo(-9, -32);
  ctx.lineTo(9, -32);
  ctx.lineTo(6, -24);
  ctx.lineTo(-6, -24);
  ctx.closePath();
  ctx.fill();
  // Satchel strap + pouch
  ctx.strokeStyle = '#5a3d24';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-8, -30);
  ctx.lineTo(12, 2);
  ctx.stroke();
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(4, -2, 12, 10);
  ctx.strokeStyle = '#5a3d24';
  ctx.strokeRect(4, -2, 12, 10);
  // Legs
  ctx.fillStyle = '#2b2620';
  ctx.fillRect(-9, 6, 7, 14);
  ctx.fillRect(3, 6, 7, 14);
  // Head
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -46, 11, 0, Math.PI * 2);
  ctx.fill();
  // Hair bun
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(-4, -56, 6, 0, Math.PI * 2);
  ctx.fill();
  // Cap with goggles
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath();
  ctx.arc(0, -50, 11.5, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-12, -52, 24, 4);
  ctx.fillStyle = '#e8b64c';
  ctx.beginPath();
  ctx.arc(3, -51, 3.4, 0, Math.PI * 2);
  ctx.arc(10, -51, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a2340';
  ctx.beginPath();
  ctx.arc(3, -51, 2, 0, Math.PI * 2);
  ctx.arc(10, -51, 2, 0, Math.PI * 2);
  ctx.fill();
  // Lantern glow in hand
  ctx.fillStyle = 'rgba(232,182,76,0.25)';
  ctx.beginPath();
  ctx.arc(20, -8, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2e6c8';
  ctx.fillRect(16, -14, 8, 12);
  ctx.strokeStyle = '#8a6d3b';
  ctx.strokeRect(16, -14, 8, 12);
  ctx.restore();
}

export function drawBarnaby(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Robe
  ctx.fillStyle = '#6b4a2f';
  ctx.beginPath();
  ctx.moveTo(-22, 10);
  ctx.quadraticCurveTo(-26, -40, -12, -48);
  ctx.lineTo(12, -48);
  ctx.quadraticCurveTo(26, -40, 22, 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#54371f';
  ctx.fillRect(-14, -48, 28, 58);
  // Arms
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-12, -38);
  ctx.lineTo(-22, -8);
  ctx.moveTo(12, -38);
  ctx.lineTo(22, -8);
  ctx.stroke();
  // Head: white hair, spectacles
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -62, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.arc(0, -68, 13, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-10, -62, 5, 0, Math.PI * 2);
  ctx.arc(10, -62, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2b2620';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-5, -60, 4.4, 0, Math.PI * 2);
  ctx.arc(6, -60, 4.4, 0, Math.PI * 2);
  ctx.moveTo(-1, -60);
  ctx.lineTo(2, -60);
  ctx.stroke();
  // Beard
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.ellipse(0, -50, 8, 7, 0, 0, Math.PI);
  ctx.fill();
  ctx.restore();
}

export function drawOrin(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  // Oilskin coat
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.moveTo(-24, 12);
  ctx.quadraticCurveTo(-28, -42, -12, -50);
  ctx.lineTo(12, -50);
  ctx.quadraticCurveTo(28, -42, 24, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#a87c1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.lineTo(0, 10);
  ctx.stroke();
  // Wide-brim hat
  ctx.fillStyle = '#e8b64c';
  ellipse(ctx, 0, -64, 22, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -68, 11, Math.PI, 0);
  ctx.fill();
  // Face: beard under the brim
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -56, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.ellipse(0, -48, 9, 7, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#2b2620';
  ctx.beginPath();
  ctx.arc(-4, -56, 1.6, 0, Math.PI * 2);
  ctx.arc(5, -56, 1.6, 0, Math.PI * 2);
  ctx.fill();
  // Pipe
  ctx.strokeStyle = '#5a3d24';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(10, -50);
  ctx.lineTo(18, -44);
  ctx.stroke();
  ctx.restore();
}

// Small square portrait for the dialogue box.
export function drawPortrait(ctx, who, x, y, size) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, size, size);
  ctx.clip();
  if (who === 'maren') {
    ctx.fillStyle = '#1a2340';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#2e6f6a';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.72, size * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.42, size * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2e6f6a';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.32, size * 0.27, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(x + size * 0.42, y + size * 0.32, size * 0.07, 0, Math.PI * 2);
    ctx.arc(x + size * 0.58, y + size * 0.32, size * 0.07, 0, Math.PI * 2);
    ctx.fill();
  } else if (who === 'barnaby') {
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#6b4a2f';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.78, size * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.42, size * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8e2d4';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.3, size * 0.27, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x + size / 2, y + size * 0.58, size * 0.18, size * 0.12, 0, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#2b2620';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + size * 0.42, y + size * 0.42, size * 0.08, 0, Math.PI * 2);
    ctx.arc(x + size * 0.58, y + size * 0.42, size * 0.08, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#12333d';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.78, size * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8c39a';
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size * 0.42, size * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.ellipse(x + size / 2, y + size * 0.26, size * 0.34, size * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a3220';
    ctx.beginPath();
    ctx.ellipse(x + size / 2, y + size * 0.56, size * 0.16, size * 0.1, 0, 0, Math.PI);
    ctx.fill();
  }
  ctx.restore();
}
