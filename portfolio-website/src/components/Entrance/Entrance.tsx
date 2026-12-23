import { ArrowRight, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { REDUCED_MOTION } from './preferences';

const introVideo = import.meta.env.BASE_URL + 'intro/vara-retro-intro.mp4';
const playbackTimeout = 15_000;

export function Entrance({ finish }: { finish: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const playbackControl = useRef<HTMLButtonElement>(null);
  const [needsPlay, setNeedsPlay] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const preference = matchMedia(REDUCED_MOTION);
    const onPreference = () => { if (preference.matches) finish(); };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
      if (event.key !== 'Tab') return;
      if (event.shiftKey && document.activeElement === playbackControl.current) {
        event.preventDefault();
        skip.current?.focus();
      } else if (!event.shiftKey && document.activeElement === skip.current) {
        event.preventDefault();
        playbackControl.current?.focus();
      }
    };
    skip.current?.focus({ preventScroll: true });
    onPreference();
    preference.addEventListener('change', onPreference);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      preference.removeEventListener('change', onPreference);
      document.removeEventListener('keydown', onKey);
    };
  }, [finish]);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;

    let active = true;
    let deadline: number | undefined;
    const clearDeadline = () => window.clearTimeout(deadline);
    const waitForPlayback = () => {
      clearDeadline();
      deadline = window.setTimeout(finish, playbackTimeout);
    };

    waitForPlayback();
    clip.addEventListener('waiting', waitForPlayback);
    clip.addEventListener('playing', clearDeadline);
    void clip.play().catch((error: DOMException) => {
      if (!active) return;
      if (error.name === 'NotAllowedError') {
        clearDeadline();
        setNeedsPlay(true);
      } else {
        finish();
      }
    });

    return () => {
      active = false;
      clearDeadline();
      clip.removeEventListener('waiting', waitForPlayback);
      clip.removeEventListener('playing', clearDeadline);
      clip.pause();
    };
  }, [finish]);

  function controlPlayback() {
    const clip = video.current;
    if (!clip) return;
    if (needsPlay) {
      void clip.play().catch(finish);
    } else {
      clip.muted = !clip.muted;
    }
  }

  const ControlIcon = needsPlay ? Play : muted ? VolumeX : Volume2;
  const controlLabel = needsPlay ? 'Play intro' : muted ? 'Enable sound' : 'Mute';

  return (
    <div className="entrance" role="dialog" aria-modal="true" aria-label="VARA portfolio intro">
      <video
        className="entrance-video"
        ref={video}
        src={introVideo}
        preload="auto"
        muted
        playsInline
        disablePictureInPicture
        aria-label="VARA intro video"
        onPlaying={() => setNeedsPlay(false)}
        onVolumeChange={({ currentTarget }) => setMuted(currentTarget.muted)}
        onEnded={finish}
        onError={finish}
      />
      <div className="entrance-controls">
        <button className="entrance-control" ref={playbackControl} type="button" onClick={controlPlayback}>
          <ControlIcon size={16} aria-hidden="true" /> {controlLabel}
        </button>
        <button className="entrance-control" ref={skip} type="button" onClick={finish}>
          Skip intro <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
