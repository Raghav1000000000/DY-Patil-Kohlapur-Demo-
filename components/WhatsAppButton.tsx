"use client";
import { MessageCircle } from "lucide-react";
import { contactInfo } from "@/lib/data";

export default function WhatsAppButton() {
  const msg = encodeURIComponent(
    "Hello, I would like to know more about admissions at D. Y. Patil University, Kolhapur."
  );
  return (
    <a
      href={`https://wa.me/${contactInfo.whatsapp}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-green-600 hover:bg-green-700 text-white font-inter font-semibold text-sm px-5 py-3 rounded-full shadow-elevation-4 hover:shadow-gold-glow transition-colors wa-float"
    >
      <MessageCircle size={20} />
      <span className="hidden md:inline">Chat with us</span>
    </a>
  );
}
