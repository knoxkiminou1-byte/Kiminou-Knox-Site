import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

export const INQUIRIES = {
  speaking: "Speaking", press: "Press or media", book: "Books or writing", basketball: "Basketball", other: "Something else",
} as const;
export type Inquiry = keyof typeof INQUIRIES;

const EMAIL = "knoxkiminou1@gmail.com";
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: { sitekey: string; callback: (token: string) => void }) => string;
      reset: (widgetId: string) => void;
    };
  }
}

/** Cloudflare's spam check. Does nothing unless a site key is configured. */
function useTurnstile(onToken: (token: string) => void) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    const render = () => {
      if (!window.turnstile || !container.current || widget.current) return;
      widget.current = window.turnstile.render(container.current, { sitekey: TURNSTILE_SITE_KEY, callback: onToken });
    };
    if (window.turnstile) return render();
    let script = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.dataset.turnstile = "true";
      document.head.appendChild(script);
    }
    script.addEventListener("load", render, { once: true });
  }, [onToken]);
  return { container, reset: () => { if (widget.current) window.turnstile?.reset(widget.current); } };
}

export default function ContactForm({ initial = "other", fixed = false }: { initial?: Inquiry; fixed?: boolean }) {
  const [inquiry, setInquiry] = useState<Inquiry>(initial);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const token = useRef("");
  const turnstile = useTurnstile(useCallback((value: string) => { token.current = value; }, []));

  useEffect(() => {
    if (fixed) return;
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && type in INQUIRIES) setInquiry(type as Inquiry);
  }, [fixed]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ organization: "", subject: "", dateWindow: "", talkTheme: "", ...values, inquiryType: inquiry, turnstileToken: token.current }),
      });
      const body = await response.json().catch(() => null);
      if (response.ok) {
        form.reset();
        setState("sent");
        setMessage("Sent. I read every message myself and usually reply within 3 to 5 business days.");
      } else {
        setState("error");
        setMessage(
          body?.fallbackEmail ? `The form can't send right now. Email me at ${body.fallbackEmail} instead.`
          : response.status === 429 ? "That's a lot of messages at once. Wait a few minutes, then try again."
          : `That didn't send. Check your email address and try again, or write to ${EMAIL}.`,
        );
      }
    } catch {
      setState("error");
      setMessage(`That didn't send. Check your connection and try again, or write to ${EMAIL}.`);
    }
    token.current = "";
    turnstile.reset();
  };

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div hidden><label>Leave this blank<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label></div>
      {!fixed && (
        <label className="field">What's this about?
          <select value={inquiry} onChange={(e) => setInquiry(e.target.value as Inquiry)} data-testid="select-inquiry-type">
            {Object.entries(INQUIRIES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field">Your name<input name="name" required autoComplete="name" data-testid="input-name" /></label>
        <label className="field">Email<input name="email" type="email" required autoComplete="email" data-testid="input-email" /></label>
      </div>
      {(inquiry === "speaking" || inquiry === "press") && (
        <label className="field">Organization <small>(optional)</small><input name="organization" autoComplete="organization" data-testid="input-organization" /></label>
      )}
      {inquiry === "speaking" && (
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="field">When? <small>(optional)</small><input name="dateWindow" placeholder="March, any weekday" data-testid="input-date-window" /></label>
          <label className="field">Topic <small>(optional)</small><input name="talkTheme" data-testid="input-talk-theme" /></label>
        </div>
      )}
      <label className="field">Message
        <textarea name="message" required minLength={10} rows={6} placeholder={inquiry === "speaking" ? "Who's the audience, and what do you want them to leave with?" : undefined} data-testid="textarea-message" />
      </label>
      {TURNSTILE_SITE_KEY && <div ref={turnstile.container} />}
      <div className="pl-2"><button type="submit" className="btn" disabled={state === "sending"} data-testid="button-submit-contact">{state === "sending" ? "Sending" : "Send message"}</button></div>
      <p role="status" className={state === "error" ? "font-semibold text-tomato" : "font-semibold text-court"}>{state === "sent" || state === "error" ? message : ""}</p>
    </form>
  );
}
