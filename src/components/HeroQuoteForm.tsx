"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SERVICES } from "@/lib/contact";
import { openQuoteOnWhatsApp } from "@/lib/whatsapp";

const labelClass = "block text-sm font-semibold text-foreground";
const fieldClass =
  "mt-1 h-10 w-full bg-transparent text-base text-foreground placeholder:text-[#5f7687] focus:outline-none";
const cellClass =
  "border-b border-[#DCE6EC] px-5 py-3 transition-colors focus-within:bg-[#EAF3FA] md:border-b-0 md:border-r";

export default function HeroQuoteForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openQuoteOnWhatsApp([
      ["From", from],
      ["To", to],
      ["Service", service],
    ]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Quick freight quote"
      className="overflow-hidden rounded bg-white shadow-xl shadow-[#173B5A]/20 ring-1 ring-[#DCE6EC] md:grid md:grid-cols-[1fr_1fr_1.1fr_auto]"
    >
      <div className={cellClass}>
        <label htmlFor="hero-from" className={labelClass}>
          Collect from
        </label>
        <input
          id="hero-from"
          name="from"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          required
          autoComplete="off"
          placeholder="e.g. Durban"
          className={fieldClass}
        />
      </div>
      <div className={cellClass}>
        <label htmlFor="hero-to" className={labelClass}>
          Deliver to
        </label>
        <input
          id="hero-to"
          name="to"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          required
          autoComplete="off"
          placeholder="e.g. Harare"
          className={fieldClass}
        />
      </div>
      <div className={`${cellClass} md:border-r-0`}>
        <label htmlFor="hero-service" className={labelClass}>
          Service
        </label>
        <select
          id="hero-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          required
          className={`${fieldClass} -ml-1 cursor-pointer`}
        >
          <option value="">Select a service</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="btn btn-primary btn-cell w-full md:w-auto"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Get a quote
      </button>
    </form>
  );
}
