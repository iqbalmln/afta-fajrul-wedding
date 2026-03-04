"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  playing: boolean;
}

export default function MusicPlayer({ playing }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Start music when parent signals (Open Invitation clicked)
  useEffect(() => {
    if (playing && audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [playing]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />

      {/* Floating button — visible only after invitation is opened */}
      {playing && (
        <button
          onClick={toggle}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition-transform active:scale-95"
          style={{
            background: "rgba(89,1,6,0.85)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.35)",
            backdropFilter: "blur(6px)",
          }}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? (
            /* Pause icon */
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="3" y="2" width="3.5" height="12" rx="1" fill="#FFDCDC" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="#FFDCDC" />
            </svg>
          ) : (
            /* Play icon */
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="#FFDCDC" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
