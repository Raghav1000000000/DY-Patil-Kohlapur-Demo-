"use client";
import { useState } from "react";
import { X } from "lucide-react";

const items = [
  "Admissions Open 2026–27 — Apply Now",
  "Last Date to Apply: 30 June 2026",
  "Helpline: +91-0231-2601234  (Mon–Sat, 9 AM–6 PM)",
  "NAAC A++ Accredited Deemed University — Kolhapur",
  "MBBS · Nursing · Pharmacy · Engineering · Management — 10 Colleges",
  "WhatsApp your queries — reply within 2 hours",
];

export default function Ticker() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const text = items.join("     ·     ");

  return (
    <div className="bg-navy-900 h-9 overflow-hidden relative flex items-center border-b border-gold/20">
      {/* Gold "Latest" chip */}
      <div className="shrink-0 flex items-center z-10 relative">
        <div className="bg-gold h-9 px-3 flex items-center">
          <span className="text-white text-[10px] font-bold uppercase tracking-widest font-inter whitespace-nowrap">
            Latest
          </span>
        </div>
        {/* Fade-out edge from chip to ticker */}
        <div className="w-6 h-9 bg-gradient-to-r from-gold to-transparent" />
      </div>

      {/* Scrolling text */}
      <div className="ticker-track text-xs font-inter text-gray-300 ml-1 flex-1 overflow-hidden">
        <span className="whitespace-nowrap pr-8">{text}</span>
        <span className="whitespace-nowrap pr-8" aria-hidden="true">{text}</span>
      </div>

      {/* Dismiss button */}
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-navy-900/90 pl-3 text-gray-500 hover:text-gray-200 transition-colors flex items-center z-10"
      >
        <X size={13} />
      </button>
    </div>
  );
}
