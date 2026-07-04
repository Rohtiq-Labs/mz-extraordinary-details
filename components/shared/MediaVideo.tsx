interface MediaVideoProps {
  src: string;
  className?: string;
  ariaLabel?: string;
}

export const MediaVideo = ({
  src,
  className = "",
  ariaLabel,
}: MediaVideoProps): React.ReactNode => {
  return (
    <video
      className={`media-video${className ? ` ${className}` : ""}`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={ariaLabel}
    />
  );
};
