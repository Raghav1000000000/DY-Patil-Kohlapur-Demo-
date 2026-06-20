"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { contactInfo, colleges } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-navy-800 text-white">
      {/* Gold accent top line */}
      <div className="h-[3px] bg-gold w-full" />

      <div className="max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand column */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-white font-bold text-sm font-inter">DYP</div>
            <div>
              <div className="font-semibold text-white font-inter">D. Y. Patil University</div>
              <div className="text-[10px] text-gray-400 font-inter">Kolhapur · Deemed University</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm font-inter leading-relaxed mb-5">
            NAAC A++ accredited Deemed to be University offering world-class education across health sciences, engineering, management, and hospitality.
          </p>
          <div className="flex flex-col gap-2">
            <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-2 text-sm text-gray-300 hover:text-gold transition-colors font-inter">
              <Phone size={14} />{contactInfo.phone}
            </a>
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 text-sm text-gray-300 hover:text-gold transition-colors font-inter">
              <Mail size={14} />{contactInfo.email}
            </a>
            <div className="flex items-start gap-2 text-sm text-gray-400 font-inter">
              <MapPin size={14} className="mt-0.5 shrink-0" />{contactInfo.address}
            </div>
          </div>

          {/* Social placeholder links */}
          <div className="flex gap-3 mt-5">
            {[
              { label: "YouTube",  href: "#", icon: "▶" },
              { label: "LinkedIn", href: "#", icon: "in" },
              { label: "Facebook", href: "#", icon: "f" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-8 h-8 bg-white/10 hover:bg-gold rounded-lg flex items-center justify-center text-xs font-bold text-white transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Our Colleges */}
        <div>
          <h3 className="font-semibold text-white text-sm font-inter uppercase tracking-wide mb-1">Our Colleges</h3>
          <div className="w-6 h-0.5 bg-gold mb-4" />
          <ul className="space-y-2">
            {colleges.map((c) => (
              <li key={c.slug}>
                <Link href={`/colleges#${c.slug}`} className="text-sm text-gray-400 hover:text-gold transition-colors font-inter">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white text-sm font-inter uppercase tracking-wide mb-1">Quick Links</h3>
          <div className="w-6 h-0.5 bg-gold mb-4" />
          <ul className="space-y-2">
            {[
              { label: "University Hospital",      href: "/hospital" },
              { label: "Admissions 2026",           href: "/admissions" },
              { label: "Accreditations",            href: "/accreditations" },
              { label: "Contact Us",                href: "/contact" },
              { label: "Mandatory Disclosures",     href: "/contact#disclosures" },
              { label: "Anti-Ragging Committee",    href: "/contact#committees" },
              { label: "Privacy Policy",            href: "/privacy" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-gray-400 hover:text-gold transition-colors font-inter">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Accreditations + WhatsApp */}
        <div>
          <h3 className="font-semibold text-white text-sm font-inter uppercase tracking-wide mb-1">Accreditations</h3>
          <div className="w-6 h-0.5 bg-gold mb-4" />
          <div className="flex flex-col gap-2 mb-6">
            {["NAAC A++ Grade", "QS I-Gauge", "NIRF Ranked", "Education World Top University"].map((a) => (
              <span key={a} className="text-xs bg-navy-700 text-gold border border-gold/30 px-3 py-1.5 rounded font-inter font-medium">
                {a}
              </span>
            ))}
          </div>
          <a
            href={`https://wa.me/${contactInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-inter font-semibold px-4 py-3 rounded-lg w-full transition-colors"
          >
            <MessageCircle size={16} /> WhatsApp Enquiry
          </a>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="bg-navy-900 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500 font-inter">
          <span>© 2026 D. Y. Patil Education Society (Deemed to be University), Kolhapur.</span>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-gray-300">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gray-300">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
