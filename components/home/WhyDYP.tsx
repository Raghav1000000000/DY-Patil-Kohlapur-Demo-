import { Award, Users, Building2, GraduationCap } from "lucide-react";
import { accreditations } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const FEATURES = [
  {
    icon: <GraduationCap size={20} />,
    title: "World-Class Faculty",
    desc: "500+ qualified faculty including MDs, PhDs, and international experts",
  },
  {
    icon: <Building2 size={20} />,
    title: "State-of-the-Art Campus",
    desc: "Modern labs, research centres, digital library, and a 1,400-bed teaching hospital",
  },
  {
    icon: <Award size={20} />,
    title: "NAAC A++ Accredited",
    desc: "Highest accreditation grade recognising academic rigour and infrastructure excellence",
  },
  {
    icon: <Users size={20} />,
    title: "Strong Alumni Network",
    desc: "15,000+ alumni working in leading hospitals, corporates, and research institutes",
  },
];

const ACC_DELAYS = ["", "delay-1", "delay-2", "delay-3"];

export default function WhyDYP() {
  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-start">

        {/* Left — features */}
        <div>
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Education That Transforms Careers"
            subtitle="For over 35 years, D. Y. Patil University Kolhapur has been shaping the careers of thousands of students. Our NAAC A++ grade reflects our commitment to quality education, research, and student success."
          />

          <div className="flex flex-col gap-4 -mt-4">
            {FEATURES.map((item) => (
              <div
                key={item.title}
                className="clift flex gap-4 items-start bg-white rounded-xl p-4 border border-gray-100 shadow-elevation-1 hover:shadow-elevation-3"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-navy-700 text-gold">
                  {item.icon}
                </div>
                <div>
                  <div className="font-semibold text-body-sm font-inter text-navy-700 mb-0.5">
                    {item.title}
                  </div>
                  <div className="text-body-sm text-gray-500 font-inter">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — accreditation cards */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          {accreditations.map((a, i) => (
            <div
              key={a.title}
              className={`clift bg-white rounded-xl p-5 border border-gray-100 shadow-elevation-1 hover:shadow-elevation-4 reveal ${ACC_DELAYS[i] ?? ""}`}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center mb-3 bg-gold/10 border border-gold/20">
                <Award size={16} className="text-gold" />
              </div>
              <div className="text-sm font-semibold font-inter text-navy-700 mb-1">
                {a.title}
              </div>
              <div className="text-xs text-gray-400 font-inter mb-3 leading-relaxed">
                {a.body}
              </div>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-md font-inter bg-gold-bg text-amber-700 border border-gold/20">
                {a.year}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
