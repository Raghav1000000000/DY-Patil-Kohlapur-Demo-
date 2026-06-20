import Link from "next/link";
import { GraduationCap, Users, IndianRupee, ArrowRight, ArrowUpRight, Award } from "lucide-react";

const COLLEGE_IMAGES: Record<string, string> = {
  medical:       "https://dypatilunikop.org/admission/images/new2/mbbs.jpeg",
  nursing:       "https://dypatilunikop.org/admission/images/new2/nursing.jpeg",
  physiotherapy: "https://dypatilunikop.org/admission/images/new2/phy.jpeg",
  pharmacy:      "https://dypatilunikop.org/admission/images/new2/pharmacy.jpeg",
  engineering:   "https://dypatilunikop.org/admission/images/new2/sem.jpeg",
  management:    "https://dypatilunikop.org/admission/images/new2/scaba.jpeg",
  hospitality:   "https://dypatilunikop.org/admission/images/new2/hospitality.jpeg",
  research:      "https://dypatilunikop.org/admission/images/new2/hospital.jpeg",
};

export type CollegeCardData = {
  slug: string;
  name: string;
  stream: string;
  badge: string;       // compact degree summary e.g. "MBBS · MD · MS"
  degrees: string[];   // full list for aria/search; not rendered on card
  seats: number;
  feeRange: string;
  website: string;
  highlight: string;
};

type Props = { college: CollegeCardData };

export default function CollegeCard({ college }: Props) {
  const streamKey = college.stream.toLowerCase();
  const img = COLLEGE_IMAGES[college.slug] ?? COLLEGE_IMAGES.medical;

  return (
    <article className="group relative bg-white rounded-card shadow-elevation-2 overflow-hidden border border-gray-100 hover:shadow-elevation-4 transition-shadow duration-base flex flex-col">

      {/* ── Image — 16:9, zoom on hover ──────────────────────── */}
      <div className="relative aspect-video flex-shrink-0 izoom">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={college.name} className="w-full h-full object-cover" />

        {/* Stream badge — top-left over image */}
        <span
          className={`sb-${streamKey} absolute top-3 left-3 text-[10px] font-semibold font-inter px-2 py-0.5 rounded border leading-none`}
        >
          {college.stream}
        </span>
      </div>

      {/* Gold bar — slides in from left on card hover */}
      <div className="h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-slow origin-left" />

      {/* ── Card body ─────────────────────────────────────────── */}
      <div className="p-5 flex flex-col flex-1">

        {/* Title — Playfair, clear focal point */}
        <h2 className="font-playfair font-bold text-heading-sm text-navy-700 leading-snug mb-4">
          {college.name}
        </h2>

        {/* Metadata — icon · label · value, consistent alignment */}
        <dl className="flex flex-col gap-2.5 mb-4">
          <div className="flex items-start gap-2 text-xs font-inter">
            <GraduationCap size={13} className="text-gold shrink-0 mt-px" />
            <dt className="text-gray-400 shrink-0 w-[72px]">Degrees</dt>
            <dd className="text-navy-700 font-medium leading-snug">{college.badge}</dd>
          </div>
          <div className="flex items-center gap-2 text-xs font-inter">
            <Users size={13} className="text-gold shrink-0" />
            <dt className="text-gray-400 shrink-0 w-[72px]">Intake</dt>
            <dd className="text-navy-700 font-medium">{college.seats} seats / year</dd>
          </div>
          <div className="flex items-center gap-2 text-xs font-inter">
            <IndianRupee size={13} className="text-gold shrink-0" />
            <dt className="text-gray-400 shrink-0 w-[72px]">Annual fees</dt>
            <dd className="text-navy-700 font-medium">{college.feeRange}</dd>
          </div>
        </dl>

        {/* Highlight — one factual line, tertiary weight */}
        <div className="flex items-center gap-1.5 pt-3 mb-5 border-t border-gray-100">
          <Award size={12} className="text-gold shrink-0" />
          <span className="text-xs text-gray-500 font-inter line-clamp-1">{college.highlight}</span>
        </div>

        {/* Actions — pushed to card bottom with mt-auto */}
        <div className="flex items-center gap-2 mt-auto">
          <Link
            href={`/colleges/${college.slug}`}
            className="btn-gold flex-1 justify-center"
            style={{ padding: "9px 14px", fontSize: 13 }}
          >
            View College <ArrowRight size={13} />
          </Link>
          {college.website && (
            <a
              href={college.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${college.name} website`}
              title="Official website"
              className="h-9 w-9 flex-shrink-0 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gold hover:text-gold transition-colors duration-fast"
            >
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>

      </div>
    </article>
  );
}
