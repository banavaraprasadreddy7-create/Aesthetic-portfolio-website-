import { useCallback, useEffect, useRef, useState } from 'react';
import { introCues } from './introCues';

interface Voice {
  source: AudioBufferSourceNode;
  gain: GainNode;
  started: number;
  offset: number;
}

interface Playback {
  context: AudioContext;
  score?: Promise<AudioBuffer>;
  buffer?: AudioBuffer;
  voice?: Voice;
  enabled: boolean;
  request: number;
}

const fadeSeconds = 0.09;

function stopVoice(playback: Playback) {
  const voice = playback.voice;
  if (!voice) return;
  playback.voice = undefined;
  const now = playback.context.currentTime;
  voice.gain.gain.cancelScheduledValues(now);
  voice.gain.gain.setTargetAtTime(0, now, 0.018);
  voice.source.stop(now + fadeSeconds);
}

function sync(playback: Playback, time: number) {
  const { context, buffer, voice, enabled } = playback;
  if (!enabled || !buffer || context.state !== 'running' || document.hidden || time >= introCues.end - 0.06) return;
  if (voice && Math.abs(context.currentTime - voice.started + voice.offset - time) < 0.17) return;
  stopVoice(playback);

  const source = context.createBufferSource();
  const gain = context.createGain();
  const started = context.currentTime + 0.012;
  source.buffer = buffer;
  source.connect(gain).connect(context.destination);
  gain.gain.setValueAtTime(0, context.currentTime);
  gain.gain.linearRampToValueAtTime(0.83, started + 0.046);
  const next = { source, gain, started, offset: time };
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
    if (playback.voice === next) playback.voice = undefined;
  };
  playback.voice = next;
  source.start(started, time);
}

export function useIntroAudio() {
  const player = useRef<Playback | null>(null);
  const sceneTime = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState('');

  const stop = useCallback(() => {
    const playback = player.current;
    if (!playback) return;
    player.current = null;
    playback.enabled = false;
    stopVoice(playback);
    window.setTimeout(() => {
      if (playback.context.state !== 'closed') void playback.context.close().catch(() => undefined);
    }, (fadeSeconds + 0.04) * 1000);
  }, []);

  const onTime = useCallback((time: number) => {
    sceneTime.current = time;
    if (player.current) sync(player.current, time);
  }, []);

  const toggle = useCallback(async () => {
    let playback = player.current;
    if (playback?.enabled) {
      playback.enabled = false;
      playback.request++;
      stopVoice(playback);
      setEnabled(false);
      return;
    }
    setError('');
    try {
      playback ??= { context: new AudioContext(), enabled: false, request: 0 };
    } catch {
      setError('Sound is unavailable in this browser.');
      return;
    }
    player.current = playback;
    playback.enabled = true;
    const request = ++playback.request;
    setEnabled(true);

    // Call resume during the button's user gesture, before loading the optional score.
    const resumed = playback.context.resume();
    let timeout = 0;
    try {
      const deadline = new Promise<never>((_, reject) => {
        timeout = window.setTimeout(() => reject(new Error('Audio could not resume')), 1800);
      });
      await Promise.race([resumed, deadline]);
      window.clearTimeout(timeout);
      if (player.current !== playback || playback.request !== request || !playback.enabled) return;
      playback.score ??= import('./introScore').then(({ renderIntroScore }) => renderIntroScore());
      const buffer = await playback.score;
      if (player.current !== playback || playback.request !== request || !playback.enabled) return;
      playback.buffer = buffer;
      if (sceneTime.current !== null) sync(playback, sceneTime.current);
    } catch {
      if (player.current !== playback || playback.request !== request) return;
      playback.enabled = false;
      playback.score = undefined;
      setEnabled(false);
      setError('Sound is unavailable. The intro will continue.');
    } finally {
      window.clearTimeout(timeout);
    }
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && player.current) stopVoice(player.current);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stop();
    };
  }, [stop]);

  return { enabled, error, onTime, stop, toggle };
}
