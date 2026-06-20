import Link from "next/link";
import { ChevronRight, Phone, MapPin } from "lucide-react";
import { contactInfo } from "@/lib/data";

export default function CtaBand() {
  return (
    <section className="relative py-28 overflow-hidden bg-navy-900">
      {/* Gold streak top border */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Warm glow from bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 100%, rgba(201,152,42,0.13), transparent)",
        }}
      />

      <div className="reveal relative z-10 max-w-3xl mx-auto px-4 text-center">
        <span
          className="slabel"
          style={{ textAlign: "center", display: "block", color: "var(--gold-lt)" }}
        >
          Applications Open
        </span>

        <h2 className="text-white mt-2 mb-5 text-display-lg">
          Shape Your Career at<br />
          <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent">
            DY Patil University
          </span>
        </h2>

        <div className="gbar-c mb-5" />

        <p className="text-gray-300 text-body-lg mb-3 max-w-xl mx-auto font-inter">
          Applications are open for 2026–27 across all 10 colleges. Merit seats fill quickly
          during peak admissions — secure your place today.
        </p>

        <p className="text-gray-500 text-sm mb-12 font-inter">
          Priority deadline:{" "}
          <strong className="text-gold-light font-semibold">30 June 2026</strong>
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <Link
            href="/admissions"
            className="btn-gold"
            style={{ padding: "14px 40px", fontSize: 15 }}
          >
            Apply Online <ChevronRight size={16} />
          </Link>
          <a
            href={`tel:${contactInfo.phone}`}
            className="btn-ghost"
            style={{ padding: "14px 40px", fontSize: 15 }}
          >
            <Phone size={15} /> Call Admissions
          </a>
        </div>

        <p className="text-gray-600 text-sm font-inter">
          <MapPin size={12} className="inline mr-1 align-middle" />
          800, Kasaba Bawada, Kolhapur – 416006, Maharashtra
        </p>
      </div>
    </section>
  );
}
