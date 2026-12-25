"use client";

import { useState } from "react";
import { ArrowRight } from "./icons";

const CONTACT_EMAIL = "hello@greenbank.example";

type Status = "idle" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus("error");
      setError("That email doesn't look right. Mind checking it?");
      return;
    }

    const subject = encodeURIComponent(`GreenBank enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setError("");
    form.reset();
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[linear-gradient(125deg,rgba(52,208,88,0.14),rgba(255,255,255,0.02)_46%,rgba(255,255,255,0.015))] px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-[80px]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-brand-300/85">Contact</p>
              <h2 className="display mt-3 max-w-[360px] text-[clamp(1.8rem,3.1vw,2.6rem)] text-white">
                Ready to get your card?
              </h2>
              <p className="mt-4 max-w-[340px] text-[14px] leading-[1.75] text-[#B7C5B9]">
                Tell us what you need and we&apos;ll come back with the right card, limits and
                cashback for how you actually spend.
              </p>

              <div className="mt-8 space-y-3 text-[13.5px] text-[#C4D1C6]">
                <p className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  {CONTACT_EMAIL}
                </p>
                <p className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  Reply within one working day
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="sr-only" htmlFor="name">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  className="field"
                />
                <label className="sr-only" htmlFor="email">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Email address"
                  autoComplete="email"
                  className="field"
                />
              </div>
              <label className="sr-only" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="What are you looking for?"
                className="field resize-none"
              />
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn-primary group">
                  Send message
                  <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p
                  role="status"
                  className={`text-[12.5px] ${status === "error" ? "text-[#FCA5A5]" : "text-brand-300"}`}
                >
                  {status === "error" ? error : null}
                  {status === "sent" ? "Opening your mail app with the message ready to send." : null}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
