import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type HeroVideoProps = {
  src: string;
  poster: string;
};

export function HeroVideo({ src, poster }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let disposed = false;
    let inView = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallScreen = window.matchMedia("(max-width: 720px)");

    const syncPlayback = () => {
      if (!inView || document.hidden || reducedMotion.matches || smallScreen.matches) {
        video.pause();
        setIsPlaying(false);
        return;
      }

      video.play().then(
        () => {
          if (!disposed) setIsPlaying(true);
        },
        () => {
          if (!disposed) setIsPlaying(false);
        },
      );
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });

    observer.observe(video);
    reducedMotion.addEventListener("change", syncPlayback);
    smallScreen.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      disposed = true;
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncPlayback);
      smallScreen.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (!video.paused) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await video.play();
      setIsPlaying(true);
    } catch (error) {
      console.error("Could not play the hero video.", error);
      setUnavailable(true);
      setIsPlaying(false);
    }
  }

  return (
    <div className={`hero-video-layer${isPlaying ? " hero-video-playing" : ""}`}>
      <img className="hero-video-poster" src={poster} alt="" aria-hidden="true" />
      <video
        ref={videoRef}
        className="hero-video"
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-hidden="true"
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setUnavailable(true);
          setIsPlaying(false);
        }}
      >
        <source src={src} type="video/mp4" />
      </video>
      {!unavailable && (
        <button
          className="hero-video-control"
          type="button"
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
          aria-pressed={isPlaying}
          onClick={togglePlayback}
        >
          {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          <span>{isPlaying ? "Pause video" : "Play video"}</span>
        </button>
      )}
    </div>
  );
}
