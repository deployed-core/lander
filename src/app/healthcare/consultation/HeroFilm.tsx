"use client";

import { useEffect, useRef, useState } from "react";
import s from "./consultation.module.css";

export default function HeroFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = film.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (enabled && entry.isIntersecting) video.play().catch(() => setPlaying(false));
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <>
      <video
        ref={film}
        className={s.film}
        aria-hidden="true"
        playsInline muted loop preload="none"
        poster="/assets/consultation/poster.jpg"
        src="/assets/consultation/hospital.mp4"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        onTimeUpdate={({ currentTarget }) => {
          if (progress.current && currentTarget.duration) {
            progress.current.style.transform = `scaleX(${currentTarget.currentTime / currentTarget.duration})`;
          }
        }}
      />
      {!failed && (
        <button
          className={s.playback}
          type="button"
          aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={() => {
            setEnabled(!playing);
            if (playing) film.current?.pause();
            else film.current?.play().catch(() => setPlaying(false));
          }}
        >
          <span className={s.track}><span ref={progress} /></span>
          <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="20" cy="20" r="19" stroke="currentColor" strokeOpacity=".65" fill="none" />
            <path d={playing ? "M15 14h3v12h-3zm7 0h3v12h-3z" : "M16 13l11 7-11 7z"} fill="currentColor" />
          </svg>
        </button>
      )}
    </>
  );
}
