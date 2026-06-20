import { Phone, Mail, MapPin, MessageCircle, Clock, Shield } from "lucide-react";
import { contactInfo } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | D. Y. Patil University Kolhapur",
  description: "Contact D. Y. Patil University Kolhapur for admissions enquiries and general information.",
};

export default function ContactPage() {
  const wa = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent("Hello, I would like to enquire about D. Y. Patil University, Kolhapur.")}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="label-tag mb-2">Get in Touch</p>
          <h1 className="display-heading text-4xl mb-3">Contact Us</h1>
          <div className="gold-bar mb-4" />
          <p className="text-gray-300 font-inter max-w-2xl">Our admissions team is available Monday–Saturday, 9 AM to 6 PM.</p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="section-heading mb-3">Reach Us Directly</h2>
            <div className="gold-bar mb-6" />
            <div className="flex flex-col gap-4">

              {/* WhatsApp — green gradient */}
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl shadow-elevation-3 hover:shadow-elevation-4 transition-shadow text-white"
                style={{ background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)" }}
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle size={26} />
                </div>
                <div>
                  <div className="font-semibold font-inter text-base">WhatsApp</div>
                  <div className="text-sm font-inter opacity-90">+91 {contactInfo.whatsapp}</div>
                  <div className="text-xs font-inter font-semibold mt-0.5 opacity-80">Fastest — typically under 2 hours</div>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${contactInfo.phone}`}
                className="flex items-center gap-4 p-5 bg-blue-50 border border-blue-100 rounded-2xl hover:shadow-elevation-2 transition-shadow"
              >
                <div className="w-12 h-12 bg-navy-700 rounded-xl flex items-center justify-center text-white shrink-0">
                  <Phone size={26} />
                </div>
                <div>
                  <div className="font-semibold text-gray-800 font-inter">Phone</div>
                  <div className="text-sm text-gray-600 font-inter">{contactInfo.phone}</div>
                  <div className="text-xs text-gray-500 font-inter mt-0.5">Mon–Sat, 9:00 AM – 6:00 PM</div>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-4 p-5 bg-cream border border-gray-100 rounded-2xl hover:shadow-elevation-2 transition-shadow"
              >
                <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center text-white shrink-0">
                  <Mail size={26} />
                </div>
                <div>
                  <div className="font-semibold text-gray-800 font-inter">Email</div>
                  <div className="text-sm text-gray-600 font-inter">{contactInfo.email}</div>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 p-5 bg-cream border border-gray-100 rounded-2xl">
                <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-gray-600 shrink-0">
                  <MapPin size={26} />
                </div>
                <div>
                  <div className="font-semibold text-gray-800 font-inter">Campus Address</div>
                  <div className="text-sm text-gray-600 font-inter leading-relaxed">{contactInfo.address}</div>
                  <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-gold font-inter font-semibold mt-1 inline-block hover:underline">
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-4 p-5 bg-cream border border-gray-100 rounded-2xl">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={22} className="text-gold" />
                </div>
                <div className="text-sm font-inter text-gray-700">
                  <span className="font-semibold text-navy-700">Office Hours:</span> Monday to Saturday, 9:00 AM – 6:00 PM IST
                </div>
              </div>

            </div>
          </div>

          {/* Right column — disclosures + committees */}
          <div className="flex flex-col gap-6" id="disclosures">
            <div className="bg-cream rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <Shield size={20} className="text-gold" />
                <h3 className="font-semibold text-navy-700 font-inter">Mandatory Disclosures (UGC)</h3>
              </div>
              <ul className="space-y-2 text-sm font-inter text-gray-700">
                {[
                  "Programme-wise sanctioned intake",
                  "Annual fee structure per programme",
                  "Faculty details and qualifications",
                  "Infrastructure and facilities",
                  "NAAC accreditation certificate (PDF)",
                  "AQAR reports (last 3 years)",
                  "Affiliation and recognition certificates",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-500 font-inter mt-4">Contact: registrar@dypatilunikop.org</p>
            </div>

            <div className="bg-cream rounded-2xl p-6 border border-gray-100" id="committees">
              <h3 className="font-semibold text-navy-700 font-inter mb-4">Statutory Committees</h3>
              <div className="flex flex-col gap-0">
                {[
                  { name: "Anti-Ragging Committee",     contact: "antiragging@dypatilunikop.org", helpline: "1800-180-5522 (UGC Helpline)" },
                  { name: "POSH Committee (ICC)",        contact: "icc@dypatilunikop.org",         helpline: "" },
                  { name: "Grievance Redressal Officer", contact: "grievance@dypatilunikop.org",   helpline: "" },
                  { name: "RTI / PIO Officer",           contact: "rti@dypatilunikop.org",         helpline: "" },
                ].map((c) => (
                  <div key={c.name} className="border-l-2 border-gold pl-3 mb-4 last:mb-0">
                    <div className="font-semibold text-navy-700 font-inter text-sm">{c.name}</div>
                    <a href={`mailto:${c.contact}`} className="text-gold hover:underline text-xs font-inter">{c.contact}</a>
                    {c.helpline && <div className="text-xs text-gray-500 font-inter mt-0.5">{c.helpline}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map CTA */}
      <section className="py-12 bg-cream text-center border-t border-gray-200">
        <MapPin size={32} className="text-gold mx-auto mb-3" />
        <p className="text-gray-600 font-inter text-sm mb-4">800, Kasaba Bawada, Kolhapur – 416006, Maharashtra, India</p>
        <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
          Open in Google Maps
        </a>
      </section>
    </>
  );
}
