"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, Award, ExternalLink, ArrowRight, Eye, Search, X } from "lucide-react";
import { colleges } from "@/lib/data";

export default function CollegesPage() {
  const [search, setSearch] = useState("");
  const [activeStream, setActiveStream] = useState("All");

  const streams = ["All", ...Array.from(new Set(colleges.map((c) => c.stream)))];

  const filtered = colleges.filter((c) => {
    const matchesStream = activeStream === "All" || c.stream === activeStream;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.stream.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.degrees.some((d) => d.toLowerCase().includes(q));
    return matchesStream && matchesSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="label-tag mb-2">Academic Disciplines</p>
          <h1 className="display-heading text-4xl mb-3">Our Colleges &amp; Institutes</h1>
          <div className="gold-bar mb-4" />
          <p className="text-gray-300 font-inter max-w-2xl">
            10 world-class institutions under one NAAC A++ accredited university.
          </p>
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-[68px] z-30 bg-white border-b border-gray-100 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative w-full sm:w-72 shrink-0">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search colleges, programmes, streams..."
              className="w-full h-10 pl-9 pr-4 text-sm font-inter border border-gray-200 rounded-lg focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold placeholder-gray-400"
            />
          </div>
          <div className="flex gap-2 flex-wrap sm:flex-nowrap overflow-x-auto pb-0.5 flex-1">
            {streams.map((stream) => (
              <button
                key={stream}
                onClick={() => setActiveStream(stream)}
                className={`shrink-0 h-8 text-xs font-inter font-semibold px-3 rounded-full transition-colors ${
                  activeStream === stream
                    ? "bg-navy-700 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-gold hover:text-gold"
                }`}
              >
                {stream}
              </button>
            ))}
          </div>
          <span className="text-xs text-gray-400 font-inter shrink-0 hidden sm:block">
            {filtered.length} of {colleges.length}
          </span>
        </div>
      </div>

      {/* Colleges grid */}
      <section className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 font-inter mb-4">No colleges found for your search.</p>
              <button
                onClick={() => { setSearch(""); setActiveStream("All"); }}
                className="inline-flex items-center gap-1.5 text-sm font-inter font-semibold text-gold border border-gold px-4 py-2 rounded-lg hover:bg-gold hover:text-white transition-colors"
              >
                <X size={14} /> Clear search
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((c) => {
                const streamKey = c.stream.toLowerCase();
                return (
                  <div
                    key={c.slug}
                    id={c.slug}
                    className={`card-base overflow-hidden stream-${streamKey}`}
                  >
                    {/* Card header */}
                    <div className="bg-navy-700 px-6 py-5 flex items-start gap-4">
                      <div className="text-4xl">{c.icon}</div>
                      <div className="flex-1">
                        <span className={`text-[10px] font-inter font-semibold uppercase tracking-wider badge-${streamKey}`}>
                          {c.stream}
                        </span>
                        <h2 className="text-white font-semibold text-lg font-inter leading-snug mt-0.5">{c.name}</h2>
                        <div className="text-gray-400 text-xs font-inter mt-1">{c.badge}</div>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="px-6 py-5">
                      <p className="text-gray-600 text-sm font-inter leading-relaxed mb-5">{c.description}</p>
                      <div className="grid grid-cols-2 gap-3 mb-5">
                        <div className="bg-cream rounded-lg p-3">
                          <div className="text-[10px] text-gray-500 font-inter uppercase tracking-wide mb-1">Intake seats</div>
                          <div className="font-semibold text-navy-700 flex items-center gap-1 text-sm font-inter">
                            <Users size={14} className="text-gold" />{c.seats} seats
                          </div>
                        </div>
                        <div className="bg-cream rounded-lg p-3">
                          <div className="text-[10px] text-gray-500 font-inter uppercase tracking-wide mb-1">Annual fees</div>
                          <div className="font-semibold text-navy-700 text-sm font-inter">{c.feeRange}</div>
                        </div>
                      </div>
                      <div className="mb-5">
                        <div className="text-[10px] text-gray-500 font-inter uppercase tracking-wide mb-2">Programmes offered</div>
                        <div className="flex flex-wrap gap-1.5">
                          {c.degrees.map((d) => (
                            <span key={d} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1 rounded font-inter">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-1.5 text-xs font-inter text-navy-700 font-semibold">
                          <Award size={13} className="text-gold" />{c.highlight}
                        </div>
                        <div className="flex gap-2">
                          <Link
                            href={"/colleges/" + c.slug}
                            className="text-xs border border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white px-3 py-1.5 rounded font-inter font-semibold transition-colors flex items-center gap-1"
                          >
                            View <Eye size={11} />
                          </Link>
                          <Link
                            href="/admissions"
                            className="text-xs bg-gold hover:bg-gold-light text-white px-3 py-1.5 rounded font-inter font-semibold transition-colors flex items-center gap-1"
                          >
                            Apply <ArrowRight size={11} />
                          </Link>
                          <Link
                            href={c.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs border border-gray-200 text-gray-600 hover:border-gold hover:text-gold px-3 py-1.5 rounded font-inter font-semibold transition-colors flex items-center gap-1"
                          >
                            Site <ExternalLink size={11} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-navy-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="display-heading text-2xl mb-3">Ready to Apply for 2026–27?</h2>
          <p className="text-gray-300 font-inter mb-6">Applications are open. Seats fill up fast.</p>
          <Link href="/admissions" className="btn-gold">
            Start Your Application <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
