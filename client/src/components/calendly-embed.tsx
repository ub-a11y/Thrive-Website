import { useEffect } from "react";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
      initInlineWidget: (options: { url: string; parentElement: HTMLElement; prefill?: object; utm?: object }) => void;
    };
  }
}

const CALENDLY_BASE_URL = "https://calendly.com/thrivedoctor/initialconsultation";

function buildCalendlyUrl(url: string) {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("hide_event_type_details", "1");
    parsed.searchParams.set("hide_gdpr_banner", "1");
    parsed.searchParams.set("primary_color", "2d5439");
    return parsed.toString();
  } catch {
    return `${url}${url.includes("?") ? "&" : "?"}hide_event_type_details=1&hide_gdpr_banner=1&primary_color=2d5439`;
  }
}

interface CalendlyEmbedProps {
  url?: string;
}

export function CalendlyEmbed({ url = CALENDLY_BASE_URL }: CalendlyEmbedProps) {
  const embedUrl = buildCalendlyUrl(url);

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
      data-url={embedUrl}
      style={{ minWidth: "320px", height: "700px", border: "none" }}
      aria-label="Book a consultation calendar"
    />
  );
}

export function CalendlyButton({ 
  url = CALENDLY_BASE_URL,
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
  const popupUrl = buildCalendlyUrl(url);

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
      window.Calendly.initPopupWidget({ url: popupUrl });
    }
    onClick?.(e);
  };

  return (
    <button onClick={handleClick} className={className} aria-label="Book a consultation" {...rest}>
      {children}
    </button>
  );
}
