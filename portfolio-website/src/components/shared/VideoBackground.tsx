import { useState } from 'react';

interface VideoBackgroundProps {
  videoId?: string;
  overlayOpacity?: string;
}

export function VideoBackground({ videoId = 'lBGzqXoRPIk', overlayOpacity = 'bg-dark-950/75' }: VideoBackgroundProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="fixed inset-0 z-[-15] w-full h-full overflow-hidden pointer-events-none select-none bg-dark-950">
      {/* YouTube Video Background Layer */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&autohide=1&modestbranding=1&enablejsapi=1&rel=0&iv_load_policy=3&disablekb=1`}
          title="ECE Background Video"
          className={`w-[300%] h-[300%] max-w-none object-cover transition-opacity duration-1000 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            pointerEvents: 'none',
            border: 'none'
          }}
          onLoad={() => setIsLoaded(true)}
          allow="autoplay; encrypted-media"
        />
      </div>

      {/* Dark Overlay for Text & Portfolio Readability */}
      <div className={`fixed inset-0 ${overlayOpacity} z-[-10] pointer-events-none`} />
    </div>
  );
}
