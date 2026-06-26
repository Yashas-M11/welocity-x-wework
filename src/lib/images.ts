/** Minimal coworking / office interiors. Verified HTTP 200. */
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  heroBg: u("photo-1497366811353-6870744d04b2", 2000),
  partnership: u("photo-1497366216548-37526070297c", 2000),
  talent: u("photo-1497215842964-222b430dc094", 1400),
  credits: u("photo-1497366216548-37526070297c", 1200),
  process: u("photo-1600607687939-ce8a6c25118c", 1200),
  enrolBg: u("photo-1497366754035-f200968a6e72", 2000),
  cities: [
    u("photo-1497366811353-6870744d04b2", 1200),
    u("photo-1497366216548-37526070297c", 1200),
    u("photo-1497366754035-f200968a6e72", 1200),
    u("photo-1497215842964-222b430dc094", 1200),
    u("photo-1497215842964-222b430dc094", 1200),
  ],
} as const;
