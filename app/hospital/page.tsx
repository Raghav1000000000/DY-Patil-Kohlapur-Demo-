import Link from "next/link";
import type { Metadata } from "next";
import {
  Phone,
  MapPin,
  ExternalLink,
  ArrowRight,
  CheckCircle,
  Activity,
  Shield,
  Users,
  Clock,
  Stethoscope,
  Heart,
  Building2,
} from "lucide-react";
import { hospitalInfo, contactInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "University Hospital | D. Y. Patil University Kolhapur",
  description:
    "D. Y. Patil University Hospital, Kolhapur — 1,400-bed super-speciality teaching hospital with 25+ specialities, 24/7 emergency care, ICU, and advanced diagnostics.",
};

export default function HospitalPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gold text-sm font-inter font-semibold uppercase tracking-wide mb-2">
            Healthcare & Clinical Training
          </p>
          <h1 className="text-4xl font-bold mb-3">{hospitalInfo.name}</h1>
          <div className="w-16 h-1 bg-gold mb-4" />
          <p className="text-gray-300 font-inter max-w-2xl leading-relaxed mb-6">
            {hospitalInfo.tagline}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${hospitalInfo.phone}`} className="btn-gold">
              <Phone size={15} /> Call Hospital
            </a>
            <a
              href={hospitalInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Visit Website <ExternalLink size={15} />
            </a>
          </div>
          <div className="mt-6 inline-flex items-center gap-2 bg-red-600/20 border border-red-400/40 text-red-300 text-xs font-inter font-semibold px-3 py-2 rounded-full">
            <Activity size={13} /> Emergency: {hospitalInfo.emergency} (24/7)
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-cream-warm py-10 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {hospitalInfo.stats.map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-5 text-center shadow-elevation-1">
                <div className="text-2xl font-bold text-gold mb-1">{s.value}</div>
                <div className="text-xs text-gray-500 font-inter uppercase tracking-wide">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold text-sm font-inter font-semibold uppercase tracking-wide mb-2">
              About the Hospital
            </p>
            <h2 className="text-2xl font-bold text-navy-700 mb-3">
              Where Healing Meets Education
            </h2>
            <div className="w-12 h-1 bg-gold mb-6" />
            <p className="text-gray-600 font-inter leading-relaxed mb-6">
              {hospitalInfo.description}
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "NAAC A++ accredited teaching hospital",
                "Affiliated with D. Y. Patil Medical College since 1989",
                "Serving patients from Kolhapur, Sangli, Satara, and beyond",
                "Residency training for MD, MS, and fellowship programmes",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm font-inter text-gray-700">
                  <CheckCircle size={15} className="text-gold shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-elevation-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hospitalInfo.image}
              alt="D. Y. Patil University Hospital Kolhapur"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 bg-cream-warm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-sm font-inter font-semibold uppercase tracking-wide mb-2">
              Clinical Services
            </p>
            <h2 className="text-2xl font-bold text-navy-700">Departments & Specialities</h2>
            <div className="w-16 h-1 bg-gold mx-auto my-4" />
            <p className="text-gray-600 font-inter text-sm max-w-xl mx-auto">
              25+ speciality departments staffed by experienced consultants and resident doctors.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {hospitalInfo.departments.map((dept) => (
              <div
                key={dept.name}
                className="bg-white rounded-xl px-4 py-3.5 border border-gray-100 shadow-elevation-1 flex items-center gap-3 hover:border-gold hover:shadow-elevation-2 transition-all"
              >
                <div className="w-7 h-7 bg-gold/10 rounded-lg flex items-center justify-center shrink-0">
                  <Stethoscope size={14} className="text-gold" />
                </div>
                <span className="text-sm font-inter font-medium text-navy-700">{dept.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-gold text-sm font-inter font-semibold uppercase tracking-wide mb-2">
              Infrastructure
            </p>
            <h2 className="text-2xl font-bold text-navy-700">Facilities & Services</h2>
            <div className="w-16 h-1 bg-gold mx-auto my-4" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hospitalInfo.facilities.map((f, i) => {
              const icons = [Heart, Shield, Activity, Building2, Users, Clock];
              const Icon = icons[i % icons.length];
              return (
                <div
                  key={f.title}
                  className="bg-cream-warm rounded-2xl p-6 border border-gray-100 hover:shadow-elevation-3 transition-shadow"
                >
                  <div className="w-11 h-11 bg-navy-700 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={20} className="text-gold" />
                  </div>
                  <h3 className="font-bold text-navy-700 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-600 font-inter leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-16 bg-cream-warm">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-gold text-sm font-inter font-semibold uppercase tracking-wide mb-2">
              Find Us
            </p>
            <h2 className="text-2xl font-bold text-navy-700 mb-3">Location & Contact</h2>
            <div className="w-12 h-1 bg-gold mb-6" />
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-sm font-inter text-gray-700">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                {hospitalInfo.address}
              </div>
              <div className="flex items-center gap-3 text-sm font-inter text-gray-700">
                <Phone size={16} className="text-gold shrink-0" />
                <a href={`tel:${hospitalInfo.phone}`} className="hover:text-gold transition-colors">
                  {hospitalInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm font-inter text-gray-700">
                <Activity size={16} className="text-red-500 shrink-0" />
                Emergency: <span className="font-bold text-red-600">{hospitalInfo.emergency}</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-elevation-1">
            <h3 className="font-bold text-navy-700 mb-4">For Medical College Enquiries</h3>
            <p className="text-sm text-gray-600 font-inter leading-relaxed mb-5">
              The hospital is the teaching facility for D. Y. Patil Medical College. For admissions to MBBS, MD, MS, or allied health programmes, contact the admissions office.
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/admissions" className="btn-gold justify-center">
                Apply to Medical College <ArrowRight size={15} />
              </Link>
              <a
                href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("Hi, I'd like to enquire about the D. Y. Patil University Hospital and Medical College.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline justify-center"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-navy-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-3">Train at Maharashtra's Premier Teaching Hospital</h2>
          <p className="text-gray-300 font-inter mb-7">
            Gain clinical exposure at a 1,400-bed hospital while pursuing MBBS, MD, MS, or nursing programmes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="btn-gold">
              Apply for Admissions 2026 <ArrowRight size={16} />
            </Link>
            <Link href="/colleges#medical" className="btn-outline">
              Medical College Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
