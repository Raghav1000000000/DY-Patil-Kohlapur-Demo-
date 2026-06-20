"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRight, ChevronLeft, Star } from "lucide-react";
import { stats } from "@/lib/data";

const Counter = dynamic(() => import("@/components/Counter"), { ssr: false });

const HERO_IMAGES = [
  "https://dypatilunikop.org/admission/images/new2/hospital.jpeg",
  "https://dypatilunikop.org/admission/images/new2/mbbs.jpeg",
  "https://dypatilunikop.org/admission/images/new2/nursing.jpeg",
  "https://dypatilunikop.org/admission/images/new2/sem.jpeg",
];

type StatKind =
  | { kind: "num"; end: number; suffix: string }
  | { kind: "text"; raw: string };

function parseStat(value: string): StatKind {
  const clean = value.replace(/,/g, "");
  const m = clean.match(/^(\d+)(\+?)$/);
  if (m) return { kind: "num", end: parseInt(m[1]), suffix: m[2] };
  if (value.includes("A++")) return { kind: "text", raw: "A++" };
  return { kind: "text", raw: value };
}

function cellCorner(i: number, total: number): string {
  const cols = 2;
  const rows = Math.ceil(total / cols);
  const row = Math.floor(i / cols);
  const col = i % cols;
  let cls = "";
  if (row === 0 && col === 0)               cls += " rounded-tl-2xl";
  if (row === 0 && col === cols - 1)        cls += " rounded-tr-2xl";
  if (row === rows - 1 && col === 0)        cls += " rounded-bl-2xl";
  if (row === rows - 1 && col === cols - 1) cls += " rounded-br-2xl";
  return cls.trim();
}

const ROTATION_MS = 5000;

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const touchStartX = useRef(0);

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % HERO_IMAGES.length),
    []
  );
  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + HERO_IMAGES.length) % HERO_IMAGES.length),
    []
  );

  useEffect(() => {
    if (paused) return;
    /* Respect OS reduced-motion — keep manual nav, stop auto-rotate */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerRef.current = setTimeout(next, ROTATION_MS);
    return () => clearTimeout(timerRef.current);
  }, [current, paused, next]);

  return (
    <section
      className="relative flex items-center min-h-[88vh] bg-navy-900 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
      }}
    >
      {/* Carousel images — CSS crossfade, opacity only (60fps) */}
      {HERO_IMAGES.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[800ms] motion-reduce:transition-none ${
            i === current ? "opacity-40" : "opacity-0"
          }`}
        />
      ))}

      {/* Directional gradient — dark left for text legibility, lighter right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(10,16,32,0.95) 0%, rgba(10,16,32,0.88) 35%, rgba(15,26,48,0.70) 60%, rgba(27,42,74,0.35) 100%)",
        }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-28 pointer-events-none"
        style={{ background: "linear-gradient(to top, rgba(10,16,32,0.55), transparent)" }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left — staggered entrance sequence */}
          <div>
            <span className="slabel hero-seq hero-seq-1">Admissions Open 2026–27</span>

            <h1 className="text-white mt-2 mb-5 text-display-xl hero-seq hero-seq-2">
              Excellence in Medicine,<br />
              Science &amp;{" "}
              <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent">
                Innovation
              </span>
            </h1>

            <p className="text-gray-300 text-body-lg leading-relaxed max-w-xl mb-8 font-inter hero-seq hero-seq-3">
              D. Y. Patil Education Society (Deemed to be University), Kolhapur — NAAC A++ accredited.
              35+ years of academic excellence across health sciences, engineering, and management.
            </p>

            <div className="flex flex-wrap gap-3 mb-10 hero-seq hero-seq-4">
              <Link href="/admissions" className="btn-gold">
                Apply Now <ChevronRight size={16} />
              </Link>
              <Link href="/colleges" className="btn-ghost">
                Explore Colleges
              </Link>
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap items-center gap-0 hero-seq hero-seq-5">
              {["NAAC A++", "QS I-Gauge", "NIRF Ranked", "35+ Years"].map((item, i) => (
                <div key={item} className="flex items-center">
                  <div className="flex items-center gap-1.5 px-3 text-xs text-gray-300 font-inter">
                    <Star size={11} className="text-gold fill-gold shrink-0" />
                    {item}
                  </div>
                  {i < 3 && <span className="h-4 w-px bg-white/20" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right — stats card */}
          <div className="flex justify-center lg:justify-end hero-seq hero-seq-3">
            <div className="bg-white rounded-2xl shadow-elevation-5 overflow-hidden w-full max-w-sm">
              <div className="h-1 bg-gradient-to-r from-gold-light via-gold to-gold" />
              <div className="grid grid-cols-2 gap-px bg-gray-100">
                {stats.map((s, i) => {
                  const parsed = parseStat(s.value);
                  return (
                    <div
                      key={s.label}
                      className={`bg-white p-5 flex flex-col gap-1 ${cellCorner(i, stats.length)}`}
                    >
                      <span className="stat-num">
                        {parsed.kind === "num" ? (
                          <Counter end={parsed.end} suffix={parsed.suffix} />
                        ) : (
                          parsed.raw
                        )}
                      </span>
                      <span className="text-xs text-gray-400 uppercase tracking-wide font-inter">
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="px-5 py-4 border-t border-gray-100 text-center bg-cream-light">
                <p className="text-xs text-gray-400 italic font-inter">
                  India&apos;s premier health sciences university · Kolhapur, Maharashtra
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Carousel controls — bottom center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        <button
          onClick={prev}
          aria-label="Previous image"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all duration-fast"
        >
          <ChevronLeft size={15} />
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero images">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Image ${i + 1} of ${HERO_IMAGES.length}`}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-base ${
                i === current
                  ? "w-5 h-1.5 bg-gold"
                  : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          aria-label="Next image"
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all duration-fast"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </section>
  );
}
