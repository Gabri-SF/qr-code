// Predefined center icons. To add one, append an entry here.
// `body` is the inner markup of an SVG with viewBox="0 0 24 24".
// Icons are drawn with a dark stroke and no fill unless an element says otherwise.
const ICONS = [
  {
    id: 'link',
    name: 'Link',
    body: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1"/>',
  },
  {
    id: 'globe',
    name: 'Website',
    body: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><ellipse cx="12" cy="12" rx="4" ry="9"/>',
  },
  {
    id: 'heart',
    name: 'Heart',
    body: '<path fill="#111" d="M12 20s-8-4.800-8-10.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15.200 12 20 12 20z"/>',
  },
  {
    id: 'star',
    name: 'Star',
    body: '<path fill="#111" d="m12 3 2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 16.900l-5.400 2.900 1.100-6.100-4.500-4.300 6.100-.8z"/>',
  },
  {
    id: 'home',
    name: 'Home',
    body: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  },
  {
    id: 'mail',
    name: 'Email',
    body: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  },
  {
    id: 'wifi',
    name: 'Wi-Fi',
    body: '<path d="M3 9a13 13 0 0 1 18 0"/><path d="M6 12.500a8.500 8.500 0 0 1 12 0"/><path d="M9 16a4.200 4.200 0 0 1 6 0"/><circle fill="#111" cx="12" cy="19" r="1"/>',
  },
  {
    id: 'camera',
    name: 'Camera',
    body: '<path d="M4 7h3.500L9 5h6l1.500 2H20a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>',
  },
];
