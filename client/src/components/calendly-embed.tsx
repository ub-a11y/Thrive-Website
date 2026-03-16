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

const prewarmedUrls = new Set<string>();

function prewarmCalendlyIframe(url: string) {
  if (prewarmedUrls.has(url)) return;
  prewarmedUrls.add(url);

  const iframe = document.createElement("iframe");
  iframe.src = url;
  iframe.setAttribute("aria-hidden", "true");
  iframe.tabIndex = -1;
  iframe.style.cssText =
    "position:fixed;width:1px;height:1px;top:-9999px;left:-9999px;opacity:0;pointer-events:none;border:none;";

  const cleanup = () => {
    if (iframe.parentNode) iframe.remove();
  };

  iframe.addEventListener("load", () => {
    setTimeout(cleanup, 2000);
  });

  setTimeout(cleanup, 20000);

  document.body.appendChild(iframe);
}

interface CalendlyEmbedProps {
  url?: string;
  onReady?: () => void;
}

const MIN_EMBED_HEIGHT = 660;

export function CalendlyEmbed({ url = CALENDLY_BASE_URL, onReady }: CalendlyEmbedProps) {
  const embedUrl = buildCalendlyUrl(url);
  const containerRef = useRef<HTMLDivElement>(null);
  const [embedHeight, setEmbedHeight] = useState<number>(MIN_EMBED_HEIGHT);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let fired = false;

    const fireReady = () => {
      if (!fired) {
        fired = true;
        onReady?.();
      }
    };

    const handleMessage = (e: MessageEvent) => {
      if (typeof e.origin === "string" && e.origin.includes("calendly.com")) {
        if (e.data?.event === "calendly.page_height") {
          const height = parseFloat(e.data?.payload?.height);
          if (height && height >= MIN_EMBED_HEIGHT) {
            setEmbedHeight(height);
          }
          fireReady();
        } else if (e.data?.event === "calendly.event_type_viewed") {
          fireReady();
        }
      }
    };
    window.addEventListener("message", handleMessage);

    const fallbackTimer = setTimeout(fireReady, 12000);

    waitForCalendly().then(() => {
      if (window.Calendly && el) {
        window.Calendly.initInlineWidget({
          url: embedUrl,
          parentElement: el,
        });
      }
    });

    return () => {
      window.removeEventListener("message", handleMessage);
      clearTimeout(fallbackTimer);
    };
  }, [embedUrl, onReady]);

  return (
    <div
      ref={containerRef}
      style={{
        minWidth: "320px",
        minHeight: `${MIN_EMBED_HEIGHT}px`,
        height: `${embedHeight}px`,
        border: "none",
        transition: "height 0.3s ease",
      }}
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
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const triggerPrewarm = () => prewarmCalendlyIframe(popupUrl);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerPrewarm();
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);

    el.addEventListener("pointerenter", triggerPrewarm, { once: true });
    el.addEventListener("focusin", triggerPrewarm, { once: true });

    return () => {
      observer.disconnect();
      el.removeEventListener("pointerenter", triggerPrewarm);
      el.removeEventListener("focusin", triggerPrewarm);
    };
  }, [popupUrl]);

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
      ref={buttonRef}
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
