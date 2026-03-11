import { useState } from "react";
import { ArrowRight, Loader2, CheckCircle, AlertCircle } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "already_subscribed" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    setErrorMessage("");
    
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        if (data.message?.includes("already")) {
          setStatus("already_subscribed");
        } else {
          setStatus("success");
          setEmail("");
        }
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to subscribe. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Connection error. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center justify-center gap-3 text-[#1D5536]" data-testid="newsletter-success" role="status" aria-live="polite">
        <CheckCircle size={20} aria-hidden="true" />
        <span className="text-sm">You're on the list. Welcome to Thrive.</span>
      </div>
    );
  }

  if (status === "already_subscribed") {
    return (
      <div className="flex items-center justify-center gap-3 text-[#1D5536]" data-testid="newsletter-already-subscribed" role="status" aria-live="polite">
        <CheckCircle size={20} aria-hidden="true" />
        <span className="text-sm">You're already subscribed. Thank you!</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" data-testid="newsletter-form">
      <div className="flex flex-col sm:flex-row gap-4">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          type="email"
          id="newsletter-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="flex-grow px-6 py-4 bg-white border border-gray-200 font-light focus:outline-none focus:border-[#1D5536] transition-colors text-sm"
          required
          aria-required="true"
          data-testid="input-newsletter-email"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors whitespace-nowrap disabled:opacity-50 flex items-center justify-center gap-2"
          data-testid="button-newsletter-subscribe"
        >
          {status === "loading" ? (
            <Loader2 className="animate-spin" size={16} aria-hidden="true" />
          ) : (
            <>
              Subscribe <ArrowRight size={14} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      
      {status === "error" && (
        <div className="flex items-center justify-center gap-2 text-red-600 text-sm" role="alert" data-testid="newsletter-error">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}
    </form>
  );
}
