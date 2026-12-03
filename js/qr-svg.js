// Turns a string (and an optional icon) into a standalone SVG document.

const QUIET_ZONE = 4; // blank modules around the code, required by the QR spec
const MIN_VERSION_WITH_ICON = 4; // smaller codes cannot spare the covered modules
const ICON_AREA_RATIO = 0.24; // width of the cleared center relative to the code

// Throws if the text does not fit in a QR code.
function createQr(text, hasIcon) {
  qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];

  const build = (version) => {
    // Level H recovers ~30% of damage, which makes room for the icon.
    const qr = qrcode(version, 'H');
    qr.addData(text);
    qr.make();
    return qr;
  };

  const qr = build(0); // 0 = smallest version that fits
  const minModules = MIN_VERSION_WITH_ICON * 4 + 17;
  return hasIcon && qr.getModuleCount() < minModules ? build(MIN_VERSION_WITH_ICON) : qr;
}

function buildQrSvg(text, icon, minPixelSize = 1024) {
  const qr = createQr(text, Boolean(icon));
  const count = qr.getModuleCount();
  const total = count + QUIET_ZONE * 2;
  // Whole pixels per module: fractional sizes distort dense codes in the PNG.
  const pixelSize = total * Math.ceil(minPixelSize / total);

  // Odd width, so the cleared square lines up with the module grid.
  let hole = 0;
  if (icon) {
    hole = Math.floor(count * ICON_AREA_RATIO);
    if (hole % 2 === 0) hole += 1;
  }
  const holeStart = (count - hole) / 2;
  const inHole = (i) => i >= holeStart && i < holeStart + hole;

  let path = '';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.isDark(row, col) && !(inHole(row) && inHole(col))) {
        path += `M${col + QUIET_ZONE} ${row + QUIET_ZONE}h1v1h-1z`;
      }
    }
  }

  let overlay = '';
  if (icon) {
    const pad = 0.75;
    const size = hole - pad * 2;
    const pos = QUIET_ZONE + holeStart + pad;
    overlay =
      `<svg x="${pos}" y="${pos}" width="${size}" height="${size}" viewBox="0 0 24 24" ` +
      'fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      `${icon.body}</svg>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${pixelSize}" height="${pixelSize}" viewBox="0 0 ${total} ${total}">` +
    `<rect width="${total}" height="${total}" fill="#fff"/>` +
    `<path d="${path}" fill="#000" shape-rendering="crispEdges"/>` +
    overlay +
    '</svg>'
  );
}
