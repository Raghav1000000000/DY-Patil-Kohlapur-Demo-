import { Award } from "lucide-react";
import { accreditations } from "@/lib/data";

export default function AccreditationsStrip() {
  return (
    <section className="reveal py-8 border-y border-cream-line bg-cream-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-3">
          {accreditations.map((a, i) => (
            <div key={a.title} className="flex items-center">
              <div className="clift flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white shadow-elevation-1 border border-gray-100 hover:shadow-elevation-3 hover:border-gold/20 transition-all duration-base cursor-default">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-gold/10 border border-gold/20">
                  <Award size={16} className="text-gold" />
                </div>
                <div>
                  <div className="text-sm font-semibold font-inter text-navy-700 leading-tight">
                    {a.title}
                  </div>
                  <div className="text-[10px] text-gray-400 font-inter uppercase tracking-wide">
                    {a.year}
                  </div>
                </div>
              </div>
              {i < accreditations.length - 1 && (
                <span className="hidden lg:block h-6 w-px bg-gray-200 ml-3" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
