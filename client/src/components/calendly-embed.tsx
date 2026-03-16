import { useEffect, useState, useCallback, useRef } from "react";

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

let calendlyReadyPromise: Promise<void> | null = null;

function waitForCalendly(): Promise<void> {
  if (window.Calendly) return Promise.resolve();
  if (calendlyReadyPromise) return calendlyReadyPromise;

  calendlyReadyPromise = new Promise<void>((resolve) => {
    const interval = setInterval(() => {
      if (window.Calendly) {
        clearInterval(interval);
        resolve();
      }
    }, 100);
    setTimeout(() => {
      clearInterval(interval);
      calendlyReadyPromise = null;
      resolve();
    }, 15000);
  });

  return calendlyReadyPromise;
}

interface CalendlyEmbedProps {
  url?: string;
}

export function CalendlyEmbed({ url = CALENDLY_BASE_URL }: CalendlyEmbedProps) {
  const embedUrl = buildCalendlyUrl(url);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    waitForCalendly().then(() => {
      if (window.Calendly && el) {
        window.Calendly.initInlineWidget({
          url: embedUrl,
          parentElement: el,
        });
      }
    });
  }, [embedUrl]);

  return (
    <div
      ref={containerRef}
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
  const [loading, setLoading] = useState(false);

  const handleClick: React.MouseEventHandler<HTMLButtonElement> = useCallback((e) => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: popupUrl });
    } else {
      setLoading(true);
      waitForCalendly().then(() => {
        setLoading(false);
        if (window.Calendly) {
          window.Calendly.initPopupWidget({ url: popupUrl });
        }
      });
    }
    onClick?.(e);
  }, [popupUrl, onClick]);

  return (
    <button
      onClick={handleClick}
      className={className}
      aria-label="Book a consultation"
      aria-busy={loading}
      disabled={loading}
      {...rest}
    >
      {loading ? (
        <span className="inline-flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Loading…
        </span>
      ) : children}
    </button>
  );
}
