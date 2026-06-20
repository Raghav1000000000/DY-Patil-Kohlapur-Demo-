import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { colleges } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const COLLEGE_IMG: Record<string, string> = {
  medical:       "https://dypatilunikop.org/admission/images/new2/mbbs.jpeg",
  nursing:       "https://dypatilunikop.org/admission/images/new2/nursing.jpeg",
  physiotherapy: "https://dypatilunikop.org/admission/images/new2/phy.jpeg",
  pharmacy:      "https://dypatilunikop.org/admission/images/new2/pharmacy.jpeg",
  engineering:   "https://dypatilunikop.org/admission/images/new2/sem.jpeg",
  management:    "https://dypatilunikop.org/admission/images/new2/scaba.jpeg",
  hospitality:   "https://dypatilunikop.org/admission/images/new2/hospitality.jpeg",
  research:      "https://dypatilunikop.org/admission/images/new2/hospital.jpeg",
};

const DELAYS = ["", "delay-1", "delay-2", "delay-3", "delay-4", "delay-5", "delay-6", "delay-7"];

export default function CollegesGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader
          eyebrow="Academic Disciplines"
          title="Our Colleges & Institutes"
          subtitle="10 institutions dedicated to excellence across healthcare, technology, management, and hospitality."
          center
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {colleges.map((c, i) => {
            const streamKey = c.stream.toLowerCase();
            const img = COLLEGE_IMG[c.slug] ?? COLLEGE_IMG.medical;
            const delay = DELAYS[i % DELAYS.length];
            return (
              <Link
                key={c.slug}
                href={`/colleges/${c.slug}`}
                className={`college-card reveal ${delay}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={c.name} />
                <div className="cc-overlay" />
                <div className="cc-gold-bar" />
                <div className="cc-body">
                  <span className={`sb-${streamKey} text-[10px] font-semibold px-2 py-0.5 rounded border font-inter`}>
                    {c.stream}
                  </span>
                  <h3 className="text-white font-bold text-sm leading-snug mt-2 font-playfair">
                    {c.name}
                  </h3>
                  <div className="text-gray-300 text-xs mt-1 font-inter">
                    {c.feeRange}
                  </div>
                  <span className="cc-apply">
                    View College <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="reveal text-center mt-12">
          <Link href="/colleges" className="btn-outline-dark">
            Browse All Colleges <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
