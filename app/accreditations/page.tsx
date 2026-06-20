import { Award, CheckCircle } from "lucide-react";
import { accreditations } from "@/lib/data";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accreditations & Rankings | D. Y. Patil University Kolhapur",
  description: "D. Y. Patil University Kolhapur holds NAAC A++ grade, QS I-Gauge, NIRF ranking and more.",
};

export default function AccreditationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="label-tag mb-2">Recognition &amp; Rankings</p>
          <h1 className="display-heading text-4xl mb-3">Accreditations &amp; Rankings</h1>
          <div className="gold-bar mb-4" />
          <p className="text-gray-300 font-inter max-w-2xl">
            Our NAAC A++ grade and national rankings reflect our commitment to academic excellence and student outcomes.
          </p>
        </div>
      </section>

      {/* Accreditation cards — editorial style */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="label-tag mb-2">Our Recognitions</p>
            <h2 className="section-heading">Accreditations</h2>
            <div className="gold-bar-center" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accreditations.map((a) => (
              <div key={a.title} className="card-base overflow-hidden">
                {/* Card header strip */}
                <div className="bg-navy-700 px-6 py-6 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-gold/15 border border-gold/30 rounded-xl flex items-center justify-center mb-3">
                    <Award size={22} className="text-gold" />
                  </div>
                  <span className="text-[10px] font-inter font-semibold bg-gold text-white px-2.5 py-0.5 rounded-full">
                    {a.year}
                  </span>
                </div>
                {/* Card body */}
                <div className="bg-cream px-6 py-5">
                  <h3 className="text-lg font-playfair font-bold text-navy-700 mb-1">{a.title}</h3>
                  <div className="text-xs text-gray-500 font-inter font-semibold mb-3">{a.body}</div>
                  <p className="text-sm text-gray-600 font-inter leading-relaxed">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NAAC A++ showcase — full-width band */}
      <section className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-navy-700 rounded-3xl px-8 py-14 text-white text-center">
            <p className="label-tag text-gold mb-4">National Assessment &amp; Accreditation Council</p>
            <div className="display-heading text-[6rem] md:text-[8rem] leading-none text-gold mb-4">A++</div>
            <p className="text-gray-300 font-inter max-w-xl mx-auto text-base leading-relaxed mb-10">
              The highest grade awarded by NAAC, recognising outstanding academic standards, research output, infrastructure excellence, and student support systems.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { value: "3.5+",    label: "Score (out of 4)" },
                { value: "2023",    label: "Last accredited" },
                { value: "2028",    label: "Valid through" },
                { value: "Cycle 3", label: "Accreditation cycle" },
              ].map((item) => (
                <div key={item.label} className="bg-white/10 rounded-xl p-4">
                  <div className="stat-number text-2xl mb-1">{item.value}</div>
                  <div className="text-xs text-gray-400 font-inter">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What it means */}
      <section className="section-pad bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="label-tag mb-2">Student Benefits</p>
          <h2 className="section-heading mb-3">What NAAC A++ Means for You</h2>
          <div className="gold-bar-center mb-10" />
          <ul className="space-y-4 text-left max-w-2xl mx-auto">
            {[
              "Your degree is recognised by all central and state government employers",
              "Eligibility for all national scholarships and fellowship programmes",
              "Higher credibility when applying for jobs or further studies abroad",
              "Access to UGC grants and research funding",
              "Assured quality of teaching, infrastructure, and student support",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm font-inter text-gray-700">
                <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />{point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-navy-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="display-heading text-2xl mb-3">Join a NAAC A++ University</h2>
          <p className="text-gray-300 font-inter mb-6">Admissions open for 2026–27. Apply for any of our 10 colleges today.</p>
          <Link href="/admissions" className="btn-gold">Apply for Admissions 2026</Link>
        </div>
      </section>
    </>
  );
}
