import { notFound } from "next/navigation";
import Link from "next/link";
import { colleges, contactInfo } from "@/lib/data";
import type { Metadata } from "next";
import {
  Users,
  BookOpen,
  Award,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  GraduationCap,
  Clock,
  IndianRupee,
} from "lucide-react";

function getDuration(degree: string): string {
  if (/^MBBS/i.test(degree)) return "5½ years";
  if (/^(MD|MS)\b/.test(degree)) return "3 years";
  if (/^Ph\.D/.test(degree)) return "3–5 years";
  if (/^Fellowship/.test(degree)) return "1–2 years";
  if (/^P\.B\.B\.Sc/.test(degree)) return "2 years";
  if (/^GNM/.test(degree)) return "3½ years";
  if (/^B\.P\.Th/.test(degree)) return "4½ years";
  if (/^D\.Pharm/.test(degree)) return "2 years";
  if (/^B\.Pharm/.test(degree)) return "4 years";
  if (/^M\.Pharm/.test(degree)) return "2 years";
  if (/^B\.Tech/.test(degree)) return "4 years";
  if (/^B\.Sc\. Nursing/.test(degree)) return "4 years";
  if (/^B\.Sc\. Hotel/.test(degree)) return "3 years";
  if (/^(BBA|BCA)/.test(degree)) return "3 years";
  if (/^MBA/.test(degree)) return "2 years";
  if (/^MCA/.test(degree)) return "2 years";
  if (/^M\.Sc/.test(degree)) return "2 years";
  if (/^M\.P/.test(degree)) return "2 years";
  return "2–4 years";
}

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const college = colleges.find((c) => c.slug === params.slug);
  if (!college) return { title: "College Not Found" };
  return {
    title: `${college.name} | D. Y. Patil University Kolhapur`,
    description: college.description,
  };
}

export function generateStaticParams() {
  return colleges.map((c) => ({ slug: c.slug }));
}

export default function CollegePage({ params }: Props) {
  const college = colleges.find((c) => c.slug === params.slug);
  if (!college) return notFound();

  const waBase = `https://wa.me/${contactInfo.whatsapp}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gold font-inter transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Back to all colleges
          </Link>
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="text-5xl">{college.icon}</div>
            <div className="flex-1">
              <span className="inline-block text-gold text-xs font-inter font-semibold uppercase tracking-widest bg-gold/10 px-2.5 py-1 rounded mb-2">
                {college.stream}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold mt-1 mb-3">{college.name}</h1>
              <div className="w-16 h-1 bg-gold mb-4" />
              <p className="text-gray-300 font-inter max-w-2xl leading-relaxed">{college.description}</p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link href="/admissions" className="btn-gold">
                  Apply Now <ArrowRight size={16} />
                </Link>
                <Link
                  href={college.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Visit College Website <ExternalLink size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts strip */}
      <section className="bg-cream-warm py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-5 text-center shadow-elevation-1">
              <Users size={22} className="text-gold mx-auto mb-2" />
              <div className="text-2xl font-bold text-navy-700">{college.seats}</div>
              <div className="text-xs text-gray-500 font-inter uppercase tracking-wide mt-1">Intake Seats</div>
            </div>
            <div className="bg-white rounded-xl p-5 text-center shadow-elevation-1">
              <IndianRupee size={22} className="text-gold mx-auto mb-2" />
              <div className="text-base font-bold text-navy-700 leading-tight">{college.feeRange}</div>
              <div className="text-xs text-gray-500 font-inter uppercase tracking-wide mt-1">Annual Fee Range</div>
            </div>
            <div className="bg-white rounded-xl p-5 text-center shadow-elevation-1">
              <BookOpen size={22} className="text-gold mx-auto mb-2" />
              <div className="text-2xl font-bold text-navy-700">{college.degrees.length}</div>
              <div className="text-xs text-gray-500 font-inter uppercase tracking-wide mt-1">Programmes Offered</div>
            </div>
            <div className="bg-white rounded-xl p-5 text-center shadow-elevation-1">
              <Award size={22} className="text-gold mx-auto mb-2" />
              <div className="text-sm font-bold text-navy-700 leading-tight">{college.highlight}</div>
              <div className="text-xs text-gray-500 font-inter uppercase tracking-wide mt-1">Highlight</div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl font-bold text-navy-700 mb-4">About {college.shortName}</h2>
            <div className="w-12 h-1 bg-gold mb-6" />
            <p className="text-gray-600 font-inter leading-relaxed mb-8">{college.description}</p>
            <h3 className="font-bold text-navy-700 mb-4">Degrees Offered</h3>
            <ul className="space-y-2.5">
              {college.degrees.map((d) => (
                <li key={d} className="flex items-center gap-2.5 text-sm font-inter text-gray-700">
                  <GraduationCap size={15} className="text-gold shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-cream-warm rounded-2xl p-7 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <Award size={22} className="text-gold shrink-0" />
              <span className="font-bold text-navy-700 text-lg">{college.highlight}</span>
            </div>
            <p className="text-gray-600 font-inter text-sm leading-relaxed mb-5">
              {college.name} is part of D. Y. Patil University, Kolhapur — accredited{" "}
              <strong>NAAC A++</strong>, the highest grade awarded by India&apos;s National
              Assessment and Accreditation Council, recognising academic rigour, infrastructure
              excellence, and research output.
            </p>
            <Link
              href="/accreditations"
              className="inline-flex items-center gap-1.5 text-sm font-inter font-semibold text-gold hover:underline"
            >
              View all accreditations <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Programmes offered */}
      <section className="py-16 bg-cream-warm">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-navy-700 mb-2">Programmes Offered</h2>
          <div className="w-12 h-1 bg-gold mb-8" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {college.degrees.map((degree) => (
              <div
                key={degree}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-elevation-1 hover:shadow-elevation-3 transition-shadow"
              >
                <div className="flex items-start gap-3 mb-4">
                  <GraduationCap size={20} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-navy-700 text-sm">{degree}</div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 font-inter mt-1">
                      <Clock size={11} /> {getDuration(degree)}
                    </div>
                  </div>
                </div>
                <Link
                  href={`${waBase}?text=${encodeURIComponent(
                    `Hi, I'm interested in the ${degree} programme at ${college.name}. Please share details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-inter font-semibold text-green-600 hover:text-green-700 transition-colors"
                >
                  <MessageCircle size={13} /> Enquire on WhatsApp
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="py-14 bg-navy-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Apply for {college.shortName} 2026–27</h2>
          <p className="text-gray-300 font-inter mb-7">Seats are limited. Begin your application today.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/admissions" className="btn-gold">
              Apply Now <ArrowRight size={16} />
            </Link>
            <Link
              href={`${waBase}?text=${encodeURIComponent(
                `Hi, I want to enquire about admissions at ${college.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <MessageCircle size={16} /> WhatsApp Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
