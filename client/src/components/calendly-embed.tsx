import { useEffect } from "react";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
      initInlineWidget: (options: { url: string; parentElement: HTMLElement; prefill?: object; utm?: object }) => void;
    };
  }
}

interface CalendlyEmbedProps {
  url?: string;
}

export function CalendlyEmbed({ url = "https://calendly.com/thrivedoctor/longevitymasterplan" }: CalendlyEmbedProps) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div 
      className="calendly-inline-widget" 
      data-url={url}
      style={{ minWidth: "320px", height: "700px" }}
      aria-label="Book a consultation calendar"
    />
  );
}

export function CalendlyButton({ 
  url = "https://calendly.com/thrivedoctor/longevitymasterplan",
  children,
  className = "",
  onClick,
  ...rest
}: { 
  url?: string; 
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>) {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script);
    };
  }, []);

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url });
    }
    onClick?.(e);
  };

  return (
    <button onClick={handleClick} className={className} aria-label="Book a consultation" {...rest}>
      {children}
    </button>
  );
}
