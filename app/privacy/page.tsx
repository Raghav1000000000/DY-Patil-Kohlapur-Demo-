import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | D. Y. Patil University Kolhapur",
  description: "Privacy policy — D. Y. Patil Education Society (Deemed to be University), Kolhapur. DPDP Act 2023 compliant.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-navy-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-3">Privacy Policy</h1>
          <div className="w-16 h-1 bg-gold mb-4" />
          <p className="text-gray-300 font-inter">Last updated: June 2026</p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 font-inter text-gray-700 leading-relaxed space-y-8">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm">
            <strong className="text-amber-800">DPDP Act 2023 Compliance:</strong>
            <span className="text-amber-700"> This website complies with India's Digital Personal Data Protection Act 2023. By submitting any form on this site, you consent to the use of your data as described below.</span>
          </div>
          {[
            { h: "1. Who We Are",           body: "D. Y. Patil Education Society (Deemed to be University), Kolhapur operates this website. Contact: privacy@dypatilunikop.org | 800, Kasaba Bawada, Kolhapur – 416006, Maharashtra." },
            { h: "2. What Data We Collect",  body: "Name, email, and phone number (from enquiry/application forms); academic details; location (city/state); and anonymised device/browser data from analytics tools." },
            { h: "3. Why We Collect It",     body: "To respond to admissions enquiries and process applications; to send programme updates and important dates; to improve the website using anonymised analytics; and to comply with UGC reporting requirements." },
            { h: "4. Your Rights (DPDP Act 2023)", body: "You have the right to access, correct, or request deletion of your personal data. You may withdraw consent at any time by emailing privacy@dypatilunikop.org." },
            { h: "5. Data Storage & Security", body: "All personal data is stored on servers within India (AWS Mumbai region). We do not sell your data to third parties. Data is retained for the admissions period plus 3 years, then securely deleted." },
          ].map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-bold text-navy-700 mb-3">{s.h}</h2>
              <p>{s.body}</p>
            </div>
          ))}
          <div className="border-t border-gray-100 pt-6">
            <Link href="/" className="text-gold hover:underline font-semibold text-sm">← Back to Home</Link>
          </div>
        </div>
      </section>
    </>
  );
}
