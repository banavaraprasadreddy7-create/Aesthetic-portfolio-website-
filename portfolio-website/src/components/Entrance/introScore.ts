import { introCues, ringAngle, ringArrivalAt, ringCount, stormCues } from './introCues';

const quiet = 0.0001;
const sampleRate = 24_000;

export async function renderIntroScore() {
  const context = new OfflineAudioContext(2, Math.ceil(introCues.end * sampleRate), sampleRate);
  const master = context.createGain();
  const compressor = context.createDynamicsCompressor();
  master.gain.value = 0.71;
  master.gain.setValueAtTime(0.71, introCues.portal + 0.48);
  master.gain.linearRampToValueAtTime(0, introCues.end - 0.018);
  compressor.threshold.value = -14;
  compressor.ratio.value = 4;
  compressor.attack.value = 0.012;
  compressor.release.value = 0.22;
  master.connect(compressor).connect(context.destination);

  const harmonics = new Float32Array([0, 1, 0.24, 0.36, 0.14, 0.19, 0.10, 0.075, 0.052]);
  const bows = context.createPeriodicWave(new Float32Array(harmonics.length), harmonics);
  const noiseBuffer = context.createBuffer(1, sampleRate * 2, sampleRate);
  const noiseSamples = noiseBuffer.getChannelData(0);
  let random = 12973;
  for (let i = 0; i < noiseSamples.length; i++) {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    noiseSamples[i] = random / 2147483648 - 1;
  }

  function envelope(at: number, duration: number, amplitude: number, attack: number, pan: number) {
    const gain = context.createGain();
    const stereo = context.createStereoPanner();
    stereo.pan.value = pan;
    gain.gain.setValueAtTime(quiet, at);
    gain.gain.linearRampToValueAtTime(amplitude, at + attack);
    gain.gain.exponentialRampToValueAtTime(quiet, at + duration);
    gain.connect(stereo).connect(master);
    return gain;
  }

  function tone(options: {
    at: number; duration: number; hz: number; endHz?: number; gain: number;
    shape?: OscillatorType | 'bows'; attack?: number; pan?: number;
  }) {
    const { at, duration, hz, endHz, gain, shape = 'sine', attack = 0.028, pan = 0 } = options;
    const osc = context.createOscillator();
    if (shape === 'bows') osc.setPeriodicWave(bows);
    else osc.type = shape;
    osc.frequency.setValueAtTime(hz, at);
    if (endHz) osc.frequency.exponentialRampToValueAtTime(endHz, at + duration);
    osc.connect(envelope(at, duration, gain, attack, pan));
    osc.start(at);
    osc.stop(at + duration);
  }

  function air(options: {
    at: number; duration: number; low: number; high: number; gain: number;
    attack?: number; pan?: number; kind?: BiquadFilterType;
  }) {
    const { at, duration, low, high, gain, attack = 0.045, pan = 0, kind = 'bandpass' } = options;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    source.buffer = noiseBuffer;
    source.loop = true;
    filter.type = kind;
    filter.Q.value = kind === 'bandpass' ? 1.6 : 0.65;
    filter.frequency.setValueAtTime(low, at);
    filter.frequency.exponentialRampToValueAtTime(high, at + duration);
    source.connect(filter).connect(envelope(at, duration, gain, attack, pan));
    source.start(at, (at * 1.271) % 1.75);
    source.stop(at + duration);
  }

  function chord(at: number, duration: number, notes: number[], gain: number, attack: number) {
    notes.forEach((hz, index) => {
      const spread = -0.48 + index * 0.28;
      tone({ at, duration, hz, gain: gain * (index === 0 ? 1 : 0.62), shape: 'bows', attack, pan: spread });
      tone({ at: at + 0.022, duration: duration - 0.04, hz: hz * 1.0031, gain: gain * 0.34, shape: 'bows', attack, pan: -spread });
    });
  }

  function impact(at: number, weight: number) {
    tone({ at, duration: 1.2, hz: 76, endHz: 35, gain: 0.33 * weight, attack: 0.023 });
    air({ at, duration: 1.16, low: 780, high: 84, gain: 0.45 * weight, attack: 0.032, kind: 'lowpass' });
    chord(at + 0.014, 1.43, [92.5, 138.59, 185, 220, 277.18], 0.24 * weight, 0.062);
  }

  function metal(at: number, pan: number, strength: number) {
    [497, 791, 1179, 1744].forEach((hz, index) => {
      tone({ at, duration: 0.64 - index * 0.11, hz, endHz: hz * 0.90, gain: strength / (1 + index), pan, attack: 0.008 });
    });
  }

  tone({ at: 0, duration: introCues.lettersDissolve + 0.44, hz: 46.25, endHz: 45.7, gain: 0.25, attack: 0.74 });
  air({ at: 0.06, duration: 5.5, low: 155, high: 340, gain: 0.25, attack: 1.25, kind: 'lowpass' });
  chord(0.48, 5.8, [92.5, 138.59, 164.81, 220], 0.105, 1.09);
  chord(2.21, 3.75, [110, 146.83, 185, 246.94], 0.087, 0.77);
  [277.18, 246.94, 329.63, 369.99].forEach((hz, i) => {
    tone({ at: 1.11 + i * 0.75, duration: 1.28, hz, gain: 0.058, shape: 'triangle', attack: 0.09, pan: (i - 1.5) * 0.19 });
  });
  const rise = introCues.logo - introCues.pullback;
  air({ at: introCues.pullback, duration: rise + 0.12, low: 210, high: 2130, gain: 0.35, attack: rise * 0.86 });
  chord(introCues.pullback, rise + 0.34, [138.59, 185, 246.94, 329.63], 0.15, rise * 0.89);
  metal(introCues.logo - 0.29, -0.31, 0.12);
  impact(introCues.logo, 0.83);
  chord(introCues.logo + 0.16, introCues.lettersDissolve - introCues.logo + 0.57, [92.5, 138.59, 185, 246.94, 277.18], 0.16, 0.46);
  air({ at: introCues.lettersDissolve, duration: 0.74, low: 3600, high: 490, gain: 0.24, attack: 0.18, pan: 0.17 });

  const charge = introCues.storm + stormCues.charge;
  const strike = introCues.storm + stormCues.strike;
  const flight = introCues.storm + stormCues.rise;
  const burst = introCues.storm + stormCues.burst;
  air({ at: charge, duration: 1.22, low: 220, high: 3900, gain: 0.27, attack: 0.51 });
  tone({ at: charge, duration: 1.36, hz: 56, endHz: 92, gain: 0.23, shape: 'triangle', attack: 0.56 });
  air({ at: strike, duration: 0.25, low: 4800, high: 820, gain: 0.57, attack: 0.008 });
  air({ at: strike + 0.035, duration: 2.58, low: 480, high: 46, gain: 0.61, attack: 0.065, kind: 'lowpass' });
  tone({ at: strike + 0.05, duration: 2.36, hz: 69, endHz: 28, gain: 0.32, attack: 0.065 });
  air({ at: flight, duration: 1.09, low: 540, high: 3800, gain: 0.25, attack: 0.15, pan: 0.24 });
  chord(flight, 2.93, [73.42, 110, 146.83, 220], 0.15, 0.57);
  air({ at: burst, duration: 0.39, low: 4900, high: 560, gain: 0.32, attack: 0.018, pan: -0.19 });
  impact(burst, 0.68);

  for (let index = 0; index < ringCount; index++) {
    const at = ringArrivalAt(index);
    const pan = 0.76 * Math.cos(ringAngle * index + Math.PI / 2);
    air({ at, duration: 0.43, low: 340 + 32 * index, high: 2280 + 60 * index, gain: 0.27, attack: 0.16, pan });
    metal(at + 0.098, pan, 0.073);
  }
  tone({ at: introCues.ringFormation, duration: 2.82, hz: 64, endHz: 83, gain: 0.15, shape: 'triangle', attack: 0.48 });
  chord(introCues.ringFormation + 0.20, 2.73, [92.5, 138.59, 185], 0.11, 0.64);
  air({ at: introCues.name - 0.20, duration: 0.76, low: 520, high: 4200, gain: 0.21, attack: 0.59 });
  tone({ at: introCues.name, duration: 0.61, hz: 554.37, gain: 0.092, shape: 'triangle', attack: 0.17 });
  impact(introCues.nameImpact, 1);
  air({ at: introCues.portal, duration: introCues.end - introCues.portal, low: 440, high: 6200, gain: 0.44, attack: 1.09 });
  tone({ at: introCues.portal, duration: introCues.end - introCues.portal, hz: 95, endHz: 30, gain: 0.24, attack: 0.64 });

  return context.startRendering();
}
