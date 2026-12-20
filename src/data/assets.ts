export const CONTACT_PHONE_DISPLAY = '054-656-9895';
export const CONTACT_PHONE_RAW = '+972546569895';
export const WHATSAPP_BASE_URL = 'https://wa.me/972546569895';

const BASE_URL = import.meta.env.BASE_URL;

export const APP_IMAGES = {
  portrait: `${BASE_URL}assets/aistudio/bar-cohen-portrait_da7d7f22.webp`,
  readingNook: `${BASE_URL}assets/aistudio/quiet-garden-reading-nook_29a45fc9.webp`,
  backdrop: `${BASE_URL}src/assets/images/inner_world_backdrop_1797739957796.jpg`,
  mandala: `${BASE_URL}icon.svg`,
} as const;
