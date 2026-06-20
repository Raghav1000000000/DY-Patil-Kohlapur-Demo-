import { studentLifeVideos, campusGallery } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

export default function StudentLife() {
  return (
    <section className="py-24 bg-navy-700">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader
          eyebrow="Campus Experience"
          title="Life at DY Patil University"
          subtitle="Experience a vibrant campus with state-of-the-art facilities, diverse academic programmes, and a thriving student community."
          center
          light
        />

        {/* Videos */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {studentLifeVideos.map((v, i) => (
            <div
              key={v.id}
              className={`reveal ${i % 4 === 0 ? "" : `delay-${i % 4}`} rounded-xl overflow-hidden bg-navy-900 border border-white/10 shadow-elevation-3`}
            >
              <video className="w-full h-44 object-cover" controls preload="none" poster={v.poster}>
                <source src={v.src} type="video/mp4" />
              </video>
              <div className="px-3 py-2.5">
                <span className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded mb-1.5 font-inter bg-gold/15 text-gold border border-gold/20">
                  {v.label}
                </span>
                <div className="text-xs text-white font-semibold font-inter leading-snug">
                  {v.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Photo gallery */}
        <div className="mt-10">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 font-inter">
            Photo Gallery
          </p>
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
            {campusGallery.map((img, i) => (
              <div
                key={img.id}
                className={`reveal ${i % 6 === 0 ? "" : `delay-${Math.min(i % 6, 7)}`} rounded-lg overflow-hidden relative group h-32 izoom cursor-pointer`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-base flex items-end p-2 bg-navy-900/75">
                  <span className="text-[10px] text-white font-semibold font-inter leading-tight">
                    {img.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
