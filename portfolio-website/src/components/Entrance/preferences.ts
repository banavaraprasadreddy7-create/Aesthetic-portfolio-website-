const SESSION_KEY = 'portfolio-vara-retro';
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function shouldPlayEntrance() {
  if (matchMedia(REDUCED_MOTION).matches || location.hash) return false;
  try {
    return !sessionStorage.getItem(SESSION_KEY);
  } catch {
    return true;
  }
}

export function rememberEntrance() {
  try {
    sessionStorage.setItem(SESSION_KEY, 'played');
  } catch {
    // The page still opens when storage is unavailable.
  }
}
