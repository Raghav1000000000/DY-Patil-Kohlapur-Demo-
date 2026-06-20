import Link from "next/link";
import { Newspaper, Calendar, MapPin, ArrowRight } from "lucide-react";
import { news, events } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

export default function NewsEvents() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader eyebrow="Stay Updated" title="News & Events" center />

        <div className="grid md:grid-cols-2 gap-10">

          {/* News */}
          <div className="reveal">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-navy-700/8 border border-navy-700/15">
                <Newspaper size={14} className="text-navy-700" />
              </div>
              <span className="font-semibold text-sm font-inter text-navy-700">Latest News</span>
            </div>
            <div className="flex flex-col gap-3">
              {news.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="clift bg-white border border-gray-100 rounded-xl p-4 shadow-elevation-1 hover:shadow-elevation-3 group cursor-pointer"
                >
                  <div className="flex items-center mb-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md font-inter bg-blue-50 text-blue-700 border border-blue-100">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-400 ml-auto font-inter">
                      {item.date}
                    </span>
                  </div>
                  <div className="text-sm font-semibold mb-1 font-inter text-navy-700 group-hover:text-gold transition-colors duration-fast">
                    {item.title}
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 font-inter">
                    {item.excerpt}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold font-inter text-gold hover:underline"
              >
                View all news <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Events */}
          <div className="reveal delay-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-gold/10 border border-gold/20">
                <Calendar size={14} className="text-gold" />
              </div>
              <span className="font-semibold text-sm font-inter text-navy-700">Upcoming Events</span>
            </div>
            <div className="flex flex-col gap-3">
              {events.map((event) => {
                const parts = event.date.split(" ");
                return (
                  <div
                    key={event.id}
                    className="clift bg-white border border-gray-100 rounded-xl p-4 flex gap-4 shadow-elevation-1 hover:shadow-elevation-3"
                  >
                    {/* Date block */}
                    <div className="shrink-0 text-center w-12 flex flex-col items-center justify-center bg-navy-700/5 rounded-lg px-2 py-2 border border-navy-700/10">
                      <div className="font-playfair text-2xl font-bold text-gold leading-none">
                        {parts[0]}
                      </div>
                      <div className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5 font-inter">
                        {parts[1]}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md font-inter bg-blue-50 text-blue-700 border border-blue-100">
                          {event.category}
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1 font-inter">
                          <MapPin size={10} className="shrink-0" />{event.location}
                        </span>
                      </div>
                      <div className="text-sm font-semibold font-inter text-navy-700">
                        {event.title}
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mt-0.5 font-inter">
                        {event.excerpt}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold font-inter text-gold hover:underline"
              >
                View all events <ArrowRight size={13} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
