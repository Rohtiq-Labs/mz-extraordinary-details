"use client";

import Image from "next/image";
import { useState } from "react";

interface MediaImageProps {
  src: string;
  className?: string;
  ariaLabel?: string;
  priority?: boolean;
  sizes?: string;
}

export const MediaImage = ({
  src,
  className = "",
  ariaLabel,
  priority = false,
  sizes = "(max-width: 860px) 100vw, 240px",
}: MediaImageProps): React.ReactNode => {
  const [isReady, setIsReady] = useState(false);

  return (
    <Image
      src={src}
      alt={ariaLabel ?? ""}
      fill
      sizes={sizes}
      quality={80}
      priority={priority}
      className={`media-image${isReady ? " is-ready" : ""}${className ? ` ${className}` : ""}`}
      onLoad={() => setIsReady(true)}
    />
  );
};
