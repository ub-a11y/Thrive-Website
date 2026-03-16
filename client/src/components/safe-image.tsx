import { useState, type ImgHTMLAttributes } from "react";

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
}

export function SafeImage({ fallbackClassName, onError, className, style, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      {...props}
      className={className}
      style={failed ? { ...style, opacity: 0 } : style}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
}
