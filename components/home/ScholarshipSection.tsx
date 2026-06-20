import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { scholarship } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ScholarshipSection() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">

        {/* Left — text */}
        <div>
          <SectionHeader
            eyebrow="Merit Scholarship"
            title={scholarship.title}
          />

          <p className="text-body-sm font-semibold italic mb-4 font-inter text-gold -mt-4">
            {scholarship.tagline}
          </p>
          <p className="text-gray-600 text-body-sm leading-relaxed mb-6 font-inter">
            {scholarship.description}
          </p>
          <ul className="flex flex-col gap-3 mb-7">
            {scholarship.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-gray-700 font-inter">
                <CheckCircle size={15} className="text-gold shrink-0 mt-0.5" />{h}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold font-inter text-gold hover:underline"
          >
            Contact admissions for details <ArrowRight size={13} />
          </Link>
        </div>

        {/* Right — image */}
        <div className="reveal delay-2 izoom rounded-2xl shadow-elevation-4 overflow-hidden border border-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={scholarship.image}
            alt="Sou. Shantadevi D. Patil Merit Scholarship"
            className="w-full object-cover max-h-96"
          />
        </div>

      </div>
    </section>
  );
}
