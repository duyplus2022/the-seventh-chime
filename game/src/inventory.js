// Inventory: item definitions and their hand-drawn icons.
// Maren's satchel starts with a Tuning Key and a Tide Ticket; the Phosphor
// Oil comes from Orin, and the Bronze Clapper Pin from the lockbox.

export const ITEM_DEFS = {
  'tuning-key': { name: 'Tuning Key', hint: 'A brass key that winds clockwork.' },
  'tide-ticket': { name: 'Tide Ticket', hint: 'The ferry stamp Orin wants to see.' },
  'phosphor-oil': { name: 'Phosphor Oil', hint: 'Harbor oil that frees salted gears.' },
  'clapper-pin': { name: 'Clapper Pin', hint: 'The bronze pin the great bell is missing.' },
};

export const ITEM_ORDER = ['tuning-key', 'tide-ticket', 'phosphor-oil', 'clapper-pin'];

export function itemName(id) {
  return (ITEM_DEFS[id] || { name: id }).name;
}

// Draw one item's icon inside a square of the given size, centered at (cx, cy).
export function drawItemIcon(ctx, id, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 2.5;
  if (id === 'tuning-key') {
    ctx.strokeStyle = '#e8b64c';
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath();
    ctx.arc(-size * 0.12, -size * 0.14, size * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-size * 0.02, -size * 0.02);
    ctx.lineTo(size * 0.28, size * 0.28);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size * 0.16, size * 0.16);
    ctx.lineTo(size * 0.3, size * 0.06);
    ctx.moveTo(size * 0.24, size * 0.24);
    ctx.lineTo(size * 0.34, size * 0.16);
    ctx.stroke();
  } else if (id === 'tide-ticket') {
    ctx.fillStyle = '#f2e6c8';
    ctx.strokeStyle = '#8a6d3b';
    ctx.beginPath();
    ctx.rect(-size * 0.3, -size * 0.18, size * 0.6, size * 0.36);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#b3402e';
    ctx.beginPath();
    ctx.moveTo(-size * 0.3, 0);
    ctx.lineTo(size * 0.3, 0);
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#b3402e';
    ctx.beginPath();
    ctx.arc(size * 0.14, -size * 0.07, size * 0.05, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'phosphor-oil') {
    ctx.fillStyle = '#7fd4c0';
    ctx.strokeStyle = '#2e6f6a';
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.3);
    ctx.quadraticCurveTo(size * 0.22, -size * 0.05, size * 0.2, size * 0.12);
    ctx.quadraticCurveTo(size * 0.18, size * 0.3, 0, size * 0.3);
    ctx.quadraticCurveTo(-size * 0.18, size * 0.3, -size * 0.2, size * 0.12);
    ctx.quadraticCurveTo(-size * 0.22, -size * 0.05, 0, -size * 0.3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.arc(-size * 0.07, size * 0.02, size * 0.045, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'clapper-pin') {
    ctx.strokeStyle = '#d98a3d';
    ctx.fillStyle = '#d98a3d';
    ctx.beginPath();
    ctx.arc(0, -size * 0.16, size * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.04);
    ctx.lineTo(0, size * 0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-size * 0.14, size * 0.2);
    ctx.lineTo(size * 0.14, size * 0.2);
    ctx.stroke();
  }
  ctx.restore();
}
