"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { navLinks, contactInfo } from "@/lib/data";
import Ticker from "@/components/Ticker";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <Ticker />

      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-base ${
          scrolled ? "shadow-elevation-3" : "border-b border-gray-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm select-none shrink-0 bg-navy-700 text-gold font-playfair">
              DYP
            </div>
            <div>
              <div className="font-bold text-sm leading-tight font-playfair text-navy-700">
                D. Y. Patil University
              </div>
              <div className="text-[10px] text-gray-400 font-inter">
                Deemed to be University · Kolhapur
              </div>
            </div>
          </Link>

          {/* Desktop centre nav */}
          <nav className="hidden lg:flex items-center" aria-label="Main navigation">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link${pathname === l.href ? " nav-link-active" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Desktop right */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-navy-700 font-inter"
            >
              <Phone size={14} /> {contactInfo.phone}
            </a>
            <Link href="/admissions" className="btn-gold" style={{ padding: "8px 20px" }}>
              Apply Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:text-navy-700 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="mobile-drawer lg:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-1 shadow-elevation-3">
            <nav aria-label="Mobile navigation">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-3 text-sm rounded-lg transition-colors font-inter font-medium ${
                    pathname === l.href
                      ? "bg-gold-bg text-navy-700 font-semibold"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex gap-3 mt-3 pt-3 border-t border-gray-100">
              <Link
                href="/admissions"
                onClick={() => setOpen(false)}
                className="btn-gold flex-1 justify-center"
                style={{ padding: "10px 16px" }}
              >
                Apply Now
              </Link>
              <a
                href={`https://wa.me/${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors font-inter"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center justify-center gap-2 py-2 text-sm text-gray-500 font-inter"
            >
              <Phone size={14} /> {contactInfo.phone}
            </a>
          </div>
        )}
      </header>
    </>
  );
}
