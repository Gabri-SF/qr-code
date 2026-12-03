const form = document.getElementById('form');
const urlInput = document.getElementById('url');
const errorBox = document.getElementById('error');
const iconList = document.getElementById('icons');
const result = document.getElementById('result');
const preview = document.getElementById('preview');
const encoded = document.getElementById('encoded');

let currentSvg = '';

function renderIconPicker() {
  const options = [{ id: '', name: 'None', body: '' }, ...ICONS];
  for (const icon of options) {
    const label = document.createElement('label');
    label.className = 'icon-option';
    label.innerHTML =
      `<input type="radio" name="icon" value="${icon.id}"${icon.id === '' ? ' checked' : ''}>` +
      '<svg viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" ' +
      `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon.body}</svg>` +
      `<span>${icon.name}</span>`;
    iconList.append(label);
  }
}

// Schemes that can run code or point at local files when scanned.
const BLOCKED_SCHEMES = ['javascript:', 'data:', 'vbscript:', 'file:'];

// Adds https:// when the scheme is missing. Returns null if it is not a usable URL.
function normalizeUrl(value) {
  const text = value.trim();
  if (!text || /\s/.test(text)) return null;
  // A colon followed by digits is a port (localhost:3000), not a scheme.
  const hasScheme = /^[a-z][a-z0-9+.-]*:(?!\d)/i.test(text);
  const candidate = hasScheme ? text : `https://${text}`;
  try {
    return BLOCKED_SCHEMES.includes(new URL(candidate).protocol) ? null : candidate;
  } catch {
    return null;
  }
}

function showError(message) {
  errorBox.textContent = message;
  urlInput.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (message) clearResult();
}

function clearResult() {
  currentSvg = '';
  result.hidden = true;
}

function generate() {
  const url = normalizeUrl(urlInput.value);
  if (!url) {
    showError('Please enter a valid URL.');
    return;
  }

  const iconId = new FormData(form).get('icon');
  const icon = ICONS.find((item) => item.id === iconId);

  try {
    currentSvg = buildQrSvg(url, icon);
  } catch {
    showError('This URL is too long to fit in a QR code.');
    return;
  }

  showError('');
  preview.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(currentSvg)}`;
  encoded.textContent = url;
  result.hidden = false;
}

function download(blob, filename) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function downloadSvg() {
  download(new Blob([currentSvg], { type: 'image/svg+xml' }), 'qrcode.svg');
}

async function downloadPng() {
  const image = new Image();
  image.src = preview.src;
  await image.decode();

  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  canvas.getContext('2d').drawImage(image, 0, 0);
  canvas.toBlob((blob) => download(blob, 'qrcode.png'), 'image/png');
}

renderIconPicker();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  generate();
});

// Never leave a QR code on screen that no longer matches the input.
urlInput.addEventListener('input', () => {
  showError('');
  clearResult();
});

iconList.addEventListener('change', () => {
  if (currentSvg) generate();
});

document.getElementById('download-svg').addEventListener('click', downloadSvg);
document.getElementById('download-png').addEventListener('click', downloadPng);
