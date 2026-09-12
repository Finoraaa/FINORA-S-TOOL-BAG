export interface QrPresetIcon {
  id: string;
  name: string;
  svgDataUri: string;
}

// Crisp inline vector SVGs converted to data URIs
function makeSvgUri(svgContent: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgContent)}`;
}

export const PRESET_LOGOS: QrPresetIcon[] = [
  {
    id: 'finora',
    name: 'Finora',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#00FF00" />
        <path d="M30 40H70V76C70 80.4183 66.4183 84 62 84H38C33.5817 84 30 80.4183 30 76V40Z" fill="#0A0A0A" />
        <path d="M38 40V30C38 23.3726 43.3726 18 50 18C56.6274 18 62 23.3726 62 30V40" stroke="#0A0A0A" stroke-width="8" stroke-linecap="round" />
        <circle cx="50" cy="56" r="6" fill="#00FF00" />
      </svg>
    `),
  },
  {
    id: 'link',
    name: 'Link',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#2563EB" />
        <path d="M42 58C37.5817 58 34 54.4183 34 50C34 45.5817 37.5817 42 42 42H50M58 42C62.4183 42 66 45.5817 66 50C66 54.4183 62.4183 58 58 58H50M42 50H58" stroke="white" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `),
  },
  {
    id: 'wifi',
    name: 'Wi-Fi',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#10B981" />
        <path d="M22 36C40 22 60 22 78 36M30 48C43 37 57 37 70 48M40 60C46 54 54 54 60 60" stroke="white" stroke-width="7" stroke-linecap="round" />
        <circle cx="50" cy="74" r="5" fill="white" />
      </svg>
    `),
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#25D366" />
        <path d="M50 20C33.4315 20 20 33.4315 20 50C20 55.7725 21.6324 61.1652 24.464 65.7485L21 79L34.6133 75.496C39.0634 78.3374 44.3475 80 50 80C66.5685 80 80 66.5685 80 50C80 33.4315 66.5685 20 50 20Z" fill="#128C7E" />
        <path d="M62.5 59.8C61.8 61.8 58.7 63.4 56.4 63.8C54.8 64.1 52.8 64.2 46.2 61.4C37.8 57.9 32.3 49.3 31.9 48.7C31.5 48.1 28.5 44.1 28.5 40C28.5 35.9 30.6 33.9 31.4 33C32.1 32.2 33.1 32 34 32C34.3 32 34.6 32 34.8 32C35.5 32 35.9 32.2 36.4 33.3C37 34.7 38.4 38.3 38.6 38.7C38.8 39.1 38.9 39.6 38.6 40.2C38.4 40.7 38.2 41 37.8 41.5C37.4 42 37 42.4 36.6 42.9C36.1 43.4 35.6 43.9 36.2 44.9C36.8 45.9 38.8 49.2 41.8 51.9C45.7 55.4 48.9 56.5 49.9 56.9C50.7 57.2 51.6 57.1 52.2 56.5C53 55.6 54 54.2 54.9 52.8C55.6 51.8 56.4 52 57.2 52.3C58.1 52.6 62.7 54.9 63.5 55.4C64.3 55.8 64.9 56.1 65.1 56.4C65.2 57.1 64.8 59 62.5 59.8Z" fill="white" />
      </svg>
    `),
  },
  {
    id: 'instagram',
    name: 'Instagram',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <defs>
          <radialGradient id="ig-grad" cx="20%" cy="100%" r="130%">
            <stop offset="0%" stop-color="#FFDD55" />
            <stop offset="20%" stop-color="#FF543E" />
            <stop offset="60%" stop-color="#C837AB" />
            <stop offset="100%" stop-color="#3771C8" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" rx="24" fill="url(#ig-grad)" />
        <rect x="25" y="25" width="50" height="50" rx="14" stroke="white" stroke-width="6" />
        <circle cx="50" cy="50" r="12" stroke="white" stroke-width="6" />
        <circle cx="63" cy="37" r="3.5" fill="white" />
      </svg>
    `),
  },
  {
    id: 'github',
    name: 'GitHub',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#181717" />
        <path fill-rule="evenodd" clip-rule="evenodd" d="M50 20C33.43 20 20 33.43 20 50C20 63.26 28.6 74.48 40.54 78.46C42.04 78.74 42.59 77.81 42.59 77.02C42.59 76.31 42.56 73.74 42.55 71.25C34.2 73.06 32.44 67.72 32.44 67.72C31.08 64.26 29.11 63.34 29.11 63.34C26.39 61.48 29.31 61.52 29.31 61.52C32.32 61.73 33.91 64.61 33.91 64.61C36.58 69.19 40.93 67.87 42.63 67.1C42.9 65.16 43.68 63.84 44.54 63.09C37.88 62.33 30.88 59.76 30.88 48.27C30.88 45 32.05 42.33 33.97 40.24C33.66 39.49 32.63 36.42 34.26 32.28C34.26 32.28 36.76 31.48 42.46 35.34C44.84 34.68 47.38 34.35 49.91 34.34C52.44 34.35 54.98 34.68 57.36 35.34C63.06 31.48 65.55 32.28 65.55 32.28C67.19 36.42 66.16 39.49 65.85 40.24C67.77 42.33 68.93 45 68.93 48.27C68.93 59.8 61.91 62.32 55.23 63.06C56.32 64 57.29 65.86 57.29 68.7C57.29 72.78 57.25 76.08 57.25 77.02C57.25 77.82 57.79 78.76 59.31 78.46C71.3 74.47 79.99 63.26 79.99 50C79.99 33.43 66.57 20 50 20Z" fill="white"/>
      </svg>
    `),
  },
  {
    id: 'youtube',
    name: 'YouTube',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#FF0000" />
        <path d="M72 37C72 37 71 31 68 29C65 25 61 25 59 25C49 24 40 24 40 24C40 24 31 24 21 25C19 25 15 25 12 29C9 31 8 37 8 37C8 37 7 43 7 50V56C7 63 8 69 8 69C8 69 9 75 12 77C15 81 20 80 22 81C30 82 40 82 40 82C40 82 49 82 59 81C61 81 65 81 68 77C71 75 72 69 72 69C72 69 73 63 73 56V50C73 43 72 37 72 37Z" transform="translate(10, 4) scale(0.8)" fill="white"/>
        <path d="M43 40L61 50L43 60V40Z" fill="#FF0000" />
      </svg>
    `),
  },
  {
    id: 'telegram',
    name: 'Telegram',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#229ED9" />
        <path d="M25 50L75 28L63 73L48 60L41 68L42 56L66 38L36 53L25 50Z" fill="white" stroke="white" stroke-width="2" stroke-linejoin="round" />
      </svg>
    `),
  },
  {
    id: 'mail',
    name: 'Mail',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#EA4335" />
        <rect x="22" y="30" width="56" height="40" rx="8" stroke="white" stroke-width="6" />
        <path d="M22 34L50 54L78 34" stroke="white" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `),
  },
  {
    id: 'phone',
    name: 'Phone',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#0EA5E9" />
        <path d="M36 28C34 28 32 30 32 32C32 48 44 60 60 60C62 60 64 58 64 56L61 48C60 46 58 45 56 46L52 48C48 45 45 42 43 38L45 34C46 32 45 30 43 29L36 28Z" fill="white" transform="scale(1.1) translate(-4, 0)" />
      </svg>
    `),
  },
  {
    id: 'crypto',
    name: 'Bitcoin',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#F7931A" />
        <path d="M60 42C62 39 60 34 54 34H42V66H55C62 66 64 61 62 57C60.5 54 58 53 58 53C61 51 61.5 45 60 42ZM47 40H52C55 40 56 42 55 45C54 47 52 47 49 47H47V40ZM53 59H47V53H53C56 53 57 55 56 57C55 59 54 59 53 59Z" fill="white" />
        <path d="M46 29V34M54 29V34M46 66V71M54 66V71" stroke="white" stroke-width="4" stroke-linecap="round" />
      </svg>
    `),
  },
  {
    id: 'star',
    name: 'Star',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#EAB308" />
        <path d="M50 22L58 39L77 42L63 56L66 75L50 66L34 75L37 56L23 42L42 39L50 22Z" fill="white" />
      </svg>
    `),
  },
  {
    id: 'heart',
    name: 'Heart',
    svgDataUri: makeSvgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
        <rect width="100" height="100" rx="24" fill="#EC4899" />
        <path d="M50 72C50 72 26 56 26 38C26 30 32 24 40 24C45 24 48 27 50 30C52 27 55 24 60 24C68 24 74 30 74 38C74 56 50 72 50 72Z" fill="white" />
      </svg>
    `),
  },
];
