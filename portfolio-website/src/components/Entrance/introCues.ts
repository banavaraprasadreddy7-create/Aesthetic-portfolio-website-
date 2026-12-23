const logoFullyVisibleAt = 8;
const logoHoldSeconds = 4;
const lettersDissolve = logoFullyVisibleAt + logoHoldSeconds;
const storm = lettersDissolve + 0.18;

export const stormCues = {
  charge: 0.2,
  strike: 0.98,
  rise: 1.67,
  burst: 4.88,
  duration: 5.5,
} as const;

const ringArrival = storm + stormCues.duration - 0.36;
const ringFormation = ringArrival + 1.69;
const name = ringFormation + 0.65;
const nameImpact = name + 0.68;
const portal = nameImpact + 3.0;

export const introCues = {
  pullback: 4,
  logo: logoFullyVisibleAt,
  lettersDissolve,
  storm,
  ringArrival,
  ringFormation,
  name,
  nameImpact,
  portal,
  fade: portal + 1.35,
  end: portal + 1.90,
} as const;

export const ringCount = 10;
export const ringAngle = Math.PI * 2 / ringCount;

export function ringArrivalAt(index: number) {
  return introCues.ringArrival + ((index * 7) % ringCount) * 0.108;
}
