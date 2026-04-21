import { useState, useEffect, type ImgHTMLAttributes } from "react";

export function SafeImage({ onError, onLoad, className, style, src, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <img
      {...props}
      src={src}
      className={className}
      style={failed ? { ...style, opacity: 0 } : style}
      onLoad={(e) => {
        setFailed(false);
        onLoad?.(e);
      }}
      onError={(e) => {
        setFailed(true);
        onError?.(e);
      }}
    />
  );
}
