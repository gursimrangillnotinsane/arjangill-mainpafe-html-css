"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

type Status = "idle" | "loading" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    window.setTimeout(() => setStatus("error"), 700);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="sr-only" htmlFor="name">
          Your Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your Name"
          className="w-full rounded-xl border border-fg/10 bg-ink-900/70 px-4 py-3 text-sm text-fg placeholder:text-fg/35 outline-none transition-colors focus:border-brand-400/60"
        />
        <label className="sr-only" htmlFor="email">
          Your Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Your Email"
          className="w-full rounded-xl border border-fg/10 bg-ink-900/70 px-4 py-3 text-sm text-fg placeholder:text-fg/35 outline-none transition-colors focus:border-brand-400/60"
        />
      </div>

      <label className="sr-only" htmlFor="subject">
        Subject
      </label>
      <input
        id="subject"
        name="subject"
        type="text"
        placeholder="Subject"
        className="mt-4 w-full rounded-xl border border-fg/10 bg-ink-900/70 px-4 py-3 text-sm text-fg placeholder:text-fg/35 outline-none transition-colors focus:border-brand-400/60"
      />

      <label className="sr-only" htmlFor="message">
        Message
      </label>
      <textarea
        id="message"
        name="message"
        rows={5}
        placeholder="Message"
        className="mt-4 w-full resize-none rounded-xl border border-fg/10 bg-ink-900/70 px-4 py-3 text-sm text-fg placeholder:text-fg/35 outline-none transition-colors focus:border-brand-400/60"
      />

      {status === "error" ? (
        <p className="mt-4 rounded-xl border border-brand-500/30 bg-brand-500/10 px-4 py-3 text-sm text-brand-200">
          Method Not Available Yet. Please reach us on WhatsApp or by phone.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
        <Send className="h-4 w-4" aria-hidden />
      </button>
    </form>
  );
}
