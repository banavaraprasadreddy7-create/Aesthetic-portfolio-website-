export interface LegacyImage {
  /** Filename of the approved, public-ready image in public/legacy/. */
  file: string;
  category?: 'childhood' | 'memories' | 'achievements' | 'projects' | 'current';
  /** Normalized focal point measured from the top-left of the image. */
  focus?: readonly [number, number];
  /** Horizontal and vertical offsets as fractions of the glyph and depth in scene units. */
  position?: readonly [number, number, number?];
  /** Hold time in seconds for photographs arriving during the pullback. */
  duration?: number;
  /** Use contain for an approved document that needs to retain its edges. */
  fit?: 'cover' | 'contain';
}

// The first four entries open on V, A, R and A in order.
export const approvedLegacyImages: readonly LegacyImage[] = [
  { file: 'memory-01.webp', category: 'memories', focus: [0.5, 0.09], position: [0.19, -0.02, 0.065] },
  { file: 'memory-02.webp', category: 'memories', focus: [0.5, 0.38], position: [0.03, 0.02, 0.014] },
  { file: 'memory-03.webp', category: 'memories', focus: [0.5, 0.58], position: [0, 0, -0.025] },
  { file: 'memory-04.webp', category: 'memories', focus: [0.55, 0.5], position: [-0.03, 0.01, 0.05] },
];

export function legacyImagesForReplay(replay: number) {
  if (approvedLegacyImages.length <= 8) return approvedLegacyImages;
  const opening = approvedLegacyImages.slice(0, 4);
  const later = approvedLegacyImages.slice(4);
  const memories = Array.from({ length: 4 }, (_, index) => later[(replay * 4 + index) % later.length]);
  return [...opening, ...memories];
}
