import { useCallback, useEffect, useRef } from 'react';
import { introCues, stormCues } from './introCues';

const source = import.meta.env.BASE_URL + 'intro/thunder-entrance';
const standardClip = `${source}.mp4`;
const clip8K = `${source}-8k.webm`;
const video8K: VideoConfiguration = {
  contentType: 'video/webm; codecs="vp09.00.60.08"',
  width: 7680,
  height: 4320,
  bitrate: 10_000_000,
  framerate: 30,
};

async function selectClip() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData || !navigator.mediaCapabilities?.decodingInfo) return standardClip;

  const capability = await navigator.mediaCapabilities.decodingInfo({ type: 'file', video: video8K });
  return capability.supported && capability.smooth ? clip8K : standardClip;
}

function easeBetween(time: number, start: number, end: number) {
  const ratio = Math.min(1, Math.max(0, (time - start) / (end - start)));
  return ratio * ratio * (3 - 2 * ratio);
}

export function useEntranceClip() {
  const wrapper = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const playback = useRef({ requested: false, blocked: false, lastSeek: -1 });

  const loadStandardClip = useCallback((clip: HTMLVideoElement) => {
    playback.current = { requested: false, blocked: false, lastSeek: -1 };
    clip.style.opacity = '0';
    clip.src = standardClip;
  }, []);

  const onTime = useCallback((time: number) => {
    const clip = video.current;
    const layer = wrapper.current;
    if (!clip || !layer) return;
    const elapsed = time - introCues.storm;
    if (elapsed >= -2 && elapsed < stormCues.duration
      && clip.readyState < HTMLMediaElement.HAVE_CURRENT_DATA
      && clip.getAttribute('src') !== standardClip) {
      loadStandardClip(clip);
    }

    const state = playback.current;
    if (elapsed < 0 || elapsed >= stormCues.duration) {
      if (state.requested) {
        clip.pause();
        state.requested = false;
      }
      layer.style.opacity = '0';
      return;
    }

    const hold = easeBetween(elapsed, 0.02, 0.46);
    const exit = 1 - easeBetween(elapsed, stormCues.duration - 0.48, stormCues.duration);
    layer.style.opacity = String(hold * exit);

    if (!state.blocked && clip.readyState >= HTMLMediaElement.HAVE_METADATA) {
      const lastFrame = Math.max(0, (Number.isFinite(clip.duration) ? clip.duration : stormCues.duration) - 0.05);
      const target = Math.min(elapsed, lastFrame);
      if (!state.requested) {
        state.requested = true;
        if (Math.abs(clip.currentTime - target) > 0.12) clip.currentTime = target;
        void clip.play().catch(() => { state.blocked = true; });
      } else if (!clip.seeking && elapsed - state.lastSeek > 0.48 && Math.abs(clip.currentTime - target) > 0.42) {
        state.lastSeek = elapsed;
        clip.currentTime = target;
      }
    }

    const hasFrame = !state.blocked && clip.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !clip.paused;
    clip.style.opacity = hasFrame ? '1' : '0';
  }, [loadStandardClip]);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;

    let active = true;
    void selectClip().catch(() => standardClip).then((selected) => {
      if (active && !clip.hasAttribute('src')) clip.src = selected;
    });
    return () => {
      active = false;
      clip.pause();
    };
  }, []);

  const view = (
    <div className="entrance-clip" ref={wrapper} aria-hidden="true">
      <img src={`${source}.webp`} alt="" decoding="async" onError={({ currentTarget }) => { currentTarget.hidden = true; }} />
      <video
        ref={video}
        preload="auto"
        muted
        playsInline
        disablePictureInPicture
        onError={({ currentTarget }) => {
          if (currentTarget.getAttribute('src') === clip8K) {
            loadStandardClip(currentTarget);
          } else {
            playback.current.blocked = true;
          }
        }}
      />
    </div>
  );

  return { view, onTime };
}
