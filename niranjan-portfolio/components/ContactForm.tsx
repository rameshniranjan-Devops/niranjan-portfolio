
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setStatus("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const j = await r.json();

      setStatus(j.message || "Unable to submit.");

      if (r.ok) {
        form.reset();
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const inputClass = `
    block w-full mt-2 rounded-lg p-3
    bg-white text-slate-900
    border border-slate-300
    placeholder:text-slate-400

    focus:outline-none
    focus:ring-2 focus:ring-blue-500
    focus:border-blue-500

    dark:bg-slate-950
    dark:text-white
    dark:border-slate-600
    dark:placeholder:text-slate-400
  `;

  return (
    <form
      onSubmit={submit}
      className="glass rounded-2xl p-7 max-w-2xl mx-auto space-y-5"
    >
      <label className="block">
        Name
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder="Enter your name"
          className={inputClass}
        />
      </label>

      <label className="block">
        Email
        <input
          type="email"
          name="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="Enter your email address"
          className={inputClass}
        />
      </label>

      <label className="block">
        Message
        <textarea
          name="message"
          required
          maxLength={4000}
          rows={5}
          placeholder="Write your message here..."
          className={inputClass}
        />
      </label>

      <button
        disabled={busy}
        className="btn-primary disabled:opacity-60"
        type="submit"
      >
        {busy ? "Sending..." : "Send Message"}
      </button>

      {status && (
        <p
          role="status"
          className="text-slate-700 dark:text-cyan-200"
        >
          {status}
        </p>
      )}
    </form>
  );
}
