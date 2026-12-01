import { useLayoutEffect, useRef, useState } from 'react';
import Envelope from './Envelope.jsx';
import Letter from './Letter.jsx';

const hasMusic = import.meta.env.VITE_HAS_MUSIC;

export default function Invitation() {
  const [phase, setPhase] = useState('sealed');
  const [isPlaying, setIsPlaying] = useState(false);
  const sealRef = useRef(null);
  const noteRef = useRef(null);
  const headingRef = useRef(null);
  const musicRef = useRef(null);
  const restoreSealFocus = useRef(false);

  useLayoutEffect(() => {
    if (phase === 'opening') {
      let active = true;
      const animations = noteRef.current.getAnimations?.() ?? [];
      Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
        if (active) setPhase('reading');
      });
      return () => { active = false; };
    }

    if (phase === 'reading' || restoreSealFocus.current) {
      window.scrollTo(0, 0);
      const target = phase === 'reading' ? headingRef.current : sealRef.current;
      target.focus({ preventScroll: true });
      restoreSealFocus.current = false;
    }
  }, [phase]);

  function playMusic() {
    const audio = musicRef.current;
    audio.play().catch(() => setIsPlaying(!audio.paused));
  }

  function openLetter() {
    if (phase !== 'sealed') return;
    setPhase('opening');
    if (hasMusic) playMusic();
  }

  function closeLetter() {
    if (hasMusic) {
      const audio = musicRef.current;
      audio.pause();
      audio.currentTime = 0;
    }

    restoreSealFocus.current = true;
    setPhase('sealed');
  }

  function toggleMusic() {
    if (musicRef.current.paused) playMusic();
    else musicRef.current.pause();
  }

  const reading = phase === 'reading';

  return (
    <div className="page mx-auto flex min-h-dvh w-full flex-col px-6 sm:px-10 xl:px-16">
      <header className="masthead flex items-center justify-between gap-4 border-b py-5 sm:py-6">
        <div className="flex items-center gap-3">
          <span className="masthead-icon" aria-hidden="true"><i className="mail-icon" /></span>
          <span className="eyebrow">Thư mời tốt nghiệp</span>
        </div>
        {hasMusic && reading && (
          <button className="quiet-button" type="button" aria-pressed={isPlaying} onClick={toggleMusic}>
            <span aria-hidden="true">♫</span>
            <span>{isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}</span>
          </button>
        )}
      </header>

      <main className="flex flex-1 flex-col">
        <Envelope phase={phase} sealRef={sealRef} noteRef={noteRef} onOpen={openLetter} />
        <Letter hidden={!reading} headingRef={headingRef} onClose={closeLetter} />
      </main>

      <div className="page-end flex items-center justify-center" aria-hidden="true"><span>♡</span></div>
      {hasMusic && (
        <audio
          ref={musicRef}
          src="/music.mp3"
          preload="none"
          loop
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setIsPlaying(false)}
        />
      )}
    </div>
  );
}
