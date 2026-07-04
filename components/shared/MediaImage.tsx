interface MediaImageProps {
  src: string;
  className?: string;
  ariaLabel?: string;
}

export const MediaImage = ({
  src,
  className = "",
  ariaLabel,
}: MediaImageProps): React.ReactNode => {
  return (
    <img
      className={`media-image${className ? ` ${className}` : ""}`}
      src={src}
      alt={ariaLabel ?? ""}
      loading="lazy"
      decoding="async"
    />
  );
};
