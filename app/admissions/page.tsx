import Link from "next/link";
import { CheckCircle, Phone, MessageCircle, Calendar, FileText, AlertCircle } from "lucide-react";
import { contactInfo } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admissions 2026 | D. Y. Patil University Kolhapur",
  description: "Apply for admissions 2026-27 at D. Y. Patil University Kolhapur. MBBS, Nursing, Pharmacy, Engineering, MBA and more.",
};

const steps = [
  { step: "1", title: "Check Eligibility", desc: "Review eligibility criteria for your chosen programme — minimum marks, entrance exam scores (NEET/JEE/MHT-CET), and age requirements." },
  { step: "2", title: "Enquire via WhatsApp", desc: "WhatsApp or call our admissions team. A counsellor will call you back within 2 hours on working days to guide you through the process." },
  { step: "3", title: "Document Verification", desc: "Submit scanned copies of marksheets, entrance score card, photo ID, and caste certificate (if applicable) for verification." },
  { step: "4", title: "Admission Confirmation", desc: "Pay the admission fee, complete the online form, and receive your official offer letter from the university." },
];

const importantDates = [
  { label: "Applications open", date: "1 March 2026",  icon: Calendar },
  { label: "Last date",         date: "30 June 2026",  icon: AlertCircle },
  { label: "Merit list",        date: "15 July 2026",  icon: Calendar },
  { label: "Classes begin",     date: "1 August 2026", icon: AlertCircle },
];

const programmes = [
  { name: "MBBS",             college: "Medical College",      duration: "5.5 years", eligibility: "NEET UG — Min 50%tile",              seats: 150 },
  { name: "B.Sc. Nursing",    college: "Nursing College",      duration: "4 years",   eligibility: "PCB — Min 45% in 12th",              seats: 100 },
  { name: "B.P.Th",           college: "Physiotherapy",        duration: "4.5 years", eligibility: "PCB — Min 45% in 12th",              seats: 60  },
  { name: "B.Pharm",          college: "Pharmacy",             duration: "4 years",   eligibility: "PCM/PCB — Min 45% in 12th",          seats: 100 },
  { name: "B.Tech",           college: "Engineering",          duration: "4 years",   eligibility: "MHT-CET / JEE Main",                 seats: 180 },
  { name: "MBA",              college: "Engineering & Mgmt",   duration: "2 years",   eligibility: "Graduation — Min 50% + MAH-MBA CET", seats: 60  },
  { name: "BBA",              college: "School of Management", duration: "3 years",   eligibility: "Min 45% in 12th (any stream)",       seats: 120 },
  { name: "B.Sc. Hotel Mgmt", college: "Hospitality",          duration: "3 years",   eligibility: "Min 45% in 12th (any stream)",       seats: 60  },
];

export default function AdmissionsPage() {
  const wa = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("Hello, I want to enquire about admissions at DY Patil University Kolhapur 2026-27.")}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="label-tag mb-2">Admissions 2026–27</p>
          <h1 className="display-heading text-4xl mb-3">Apply to D. Y. Patil University</h1>
          <div className="gold-bar mb-4" />
          <p className="text-gray-300 font-inter max-w-2xl mb-6">
            Applications are open for all programmes. Our team is available Monday–Saturday, 9 AM to 6 PM.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-gold">
              <MessageCircle size={16} /> WhatsApp Us Now
            </a>
            <a href={`tel:${contactInfo.phone}`} className="btn-outline">
              <Phone size={15} /> {contactInfo.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Important dates banner */}
      <div className="bg-gold text-white py-3">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-6 items-center font-inter text-sm">
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle size={15} /> Important Dates 2026–27
          </div>
          {importantDates.map(({ label, date, icon: Icon }) => (
            <div key={label} className="flex items-center gap-1.5">
              <Icon size={12} />
              <span className="opacity-80">{label}:</span>
              <span className="font-semibold">{date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How to Apply */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="label-tag mb-2">Process</p>
            <h2 className="section-heading">How to Apply</h2>
            <div className="gold-bar-center" />
          </div>
          {/* Steps with connector line */}
          <div className="relative grid md:grid-cols-4 gap-6">
            {/* Desktop connector line */}
            <div
              className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-px border-t border-dashed border-gray-300"
              aria-hidden
            />
            {steps.map((s) => (
              <div key={s.step} className="bg-cream rounded-xl p-6 border border-gray-100 relative">
                <div className="w-12 h-12 bg-navy-700 text-gold rounded-full flex items-center justify-center font-playfair font-bold text-xl mb-4 relative z-10">
                  {s.step}
                </div>
                <h3 className="font-semibold text-navy-700 font-inter mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600 font-inter leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programmes table */}
      <section className="section-pad bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="label-tag mb-2">2026–27</p>
            <h2 className="section-heading">Programmes &amp; Eligibility</h2>
            <div className="gold-bar-center" />
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-elevation-2 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-inter">
                <thead className="sticky top-0 z-10">
                  <tr className="bg-navy-700 text-white">
                    <th className="text-left px-5 py-3 font-semibold">Programme</th>
                    <th className="text-left px-5 py-3 font-semibold">College</th>
                    <th className="text-left px-5 py-3 font-semibold">Duration</th>
                    <th className="text-left px-5 py-3 font-semibold">Eligibility</th>
                    <th className="text-center px-5 py-3 font-semibold">Seats</th>
                    <th className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {programmes.map((p) => (
                    <tr
                      key={p.name}
                      className="border-b border-gray-50 hover:bg-gold-bg transition-colors"
                    >
                      <td className="px-5 py-3 font-semibold text-navy-700">{p.name}</td>
                      <td className="px-5 py-3 text-gray-600">{p.college}</td>
                      <td className="px-5 py-3 text-gray-600">{p.duration}</td>
                      <td className="px-5 py-3 text-gray-600">{p.eligibility}</td>
                      <td className="px-5 py-3 text-center font-semibold text-navy-700">{p.seats}</td>
                      <td className="px-5 py-3">
                        <a
                          href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("I want to apply for " + p.name + " at DY Patil University 2026-27")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs bg-gold text-white px-3 py-1.5 rounded font-semibold hover:bg-gold-light transition-colors"
                        >
                          Enquire
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Documents + Contact */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="section-heading mb-3">Documents Required</h2>
            <div className="gold-bar mb-6" />
            <ul className="space-y-3">
              {[
                "10th Mark Sheet (SSC / equivalent)",
                "12th Mark Sheet (HSC / equivalent)",
                "NEET / JEE / MHT-CET Score Card (where applicable)",
                "Transfer Certificate",
                "Migration Certificate (if from outside Maharashtra)",
                "Domicile Certificate",
                "Caste Certificate (if applicable)",
                "6 passport-size photographs",
                "Aadhaar Card / Photo ID",
                "Medical fitness certificate",
              ].map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm font-inter text-gray-700">
                  <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />{d}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-navy-700 rounded-2xl p-8 text-white">
            <FileText size={28} className="text-gold mb-3" />
            <h3 className="text-xl font-playfair font-bold mb-2">Have Questions?</h3>
            <p className="text-gray-300 font-inter text-sm leading-relaxed mb-6">
              Our counsellors are available Monday–Saturday, 9 AM to 6 PM to help with programmes, fees, and applications.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-inter font-semibold transition-colors"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
              <a
                href={`tel:${contactInfo.phone}`}
                className="flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 py-3 rounded-lg font-inter font-semibold transition-colors"
              >
                <Phone size={18} /> {contactInfo.phone}
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-center text-sm text-gray-400 hover:text-gold transition-colors font-inter"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
