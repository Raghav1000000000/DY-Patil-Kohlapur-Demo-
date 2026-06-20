"use client";
import { useState } from "react";
import { X } from "lucide-react";

const announcements = [
  "🎓  Admissions Open 2026–27 — Apply Now",
  "📅  Last Date to Apply: 30 June 2026",
  "📞  Call us: +91-0231-2601234",
  "⭐  NAAC A++ Accredited Deemed University — Kolhapur",
  "🏥  MBBS, Nursing, Pharmacy, Engineering & more — 10 Colleges",
  "💬  WhatsApp your queries — reply within 2 hours",
];

export default function AnnouncementTicker() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const text = announcements.join("     ·     ");
  return (
    <div
      className="bg-[#0F1A30] text-white overflow-hidden relative flex items-center"
      style={{ height: "36px" }}
    >
      <div className="ticker-track text-xs font-sans" style={{ gap: "0" }}>
        <span className="whitespace-nowrap pr-8">{text}</span>
        <span className="whitespace-nowrap pr-8" aria-hidden="true">{text}</span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors z-10 bg-[#0F1A30] pl-2"
      >
        <X size={14} />
      </button>
    </div>
  );
}
