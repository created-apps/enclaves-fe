"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

export function BrochureGate({ children, className, url }: { children: ReactNode; className?: string; url: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className={className} type="button" onClick={() => setOpen(true)}>
        {children}
      </button>
      {open ? <BrochureModal url={url} onClose={() => setOpen(false)} /> : null}
    </>
  );
}

function BrochureModal({ url, onClose }: { url: string; onClose: () => void }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "done">("idle");
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    dialog.current?.focus();
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/brochure-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("done");
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="brochure-modal" role="dialog" aria-modal="true" aria-labelledby="brochure-title" tabIndex={-1} ref={dialog}>
        <button className="modal-close" type="button" aria-label="Close brochure form" onClick={onClose}>×</button>
        <span className="kicker">THE 2027 GUIDE</span>
        {status === "done" ? (
          <div className="success-state">
            <span aria-hidden="true">✓</span>
            <h2 id="brochure-title">You’re all set.</h2>
            <p>The brochure opened in a new tab. If it didn’t, <a href={url} target="_blank" rel="noreferrer">open it here</a>.</p>
          </div>
        ) : (
          <>
            <h2 id="brochure-title">Get the Enclaves brochure.</h2>
            <p className="modal-intro">Share a few details to access the full programme guide.</p>
            <form onSubmit={handleSubmit}>
              <label>Full name<input name="name" type="text" required minLength={2} placeholder="John Smith" autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required placeholder="hi@example.com" autoComplete="email" /></label>
              <div className="field-row">
                <label>Phone<input name="phone" type="tel" required placeholder="+91XXXXXXXXXX" autoComplete="tel" /></label>
                <label>School<input name="school" type="text" required placeholder="Your school" autoComplete="organization" /></label>
              </div>
              {status === "error" ? <p className="form-error" role="alert">{error}</p> : null}
              <button className="button button--dark form-submit" type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Preparing brochure…" : "Access brochure"}
              </button>
              <p className="form-note">By continuing, you agree that CreatED may contact you about Enclaves.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
