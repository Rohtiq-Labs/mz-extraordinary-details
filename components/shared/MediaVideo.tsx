"use client";

import { useEffect, useRef, useState } from "react";

interface MediaVideoProps {
  src: string;
  className?: string;
  ariaLabel?: string;
  priority?: boolean;
}

export const MediaVideo = ({
  src,
  className = "",
  ariaLabel,
  priority = false,
}: MediaVideoProps): React.ReactNode => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeSrc, setActiveSrc] = useState<string | undefined>(priority ? src : undefined);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (priority || activeSrc) return;

    const video = videoRef.current;
    if (!video) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        setActiveSrc(src);
        io.disconnect();
      },
      { rootMargin: "320px 0px", threshold: 0.01 }
    );

    io.observe(video);
    return () => io.disconnect();
  }, [activeSrc, priority, src]);

  useEffect(() => {
    setIsReady(false);
  }, [activeSrc]);

  const handleReady = (): void => {
    setIsReady(true);
    videoRef.current?.play().catch(() => undefined);
  };

  return (
    <video
      ref={videoRef}
      className={`media-video${isReady ? " is-ready" : ""}${className ? ` ${className}` : ""}`}
      src={activeSrc}
      autoPlay
      muted
      loop
      playsInline
      preload={priority ? "auto" : "none"}
      aria-label={ariaLabel}
      onLoadedData={handleReady}
      onCanPlay={handleReady}
    />
  );
};
