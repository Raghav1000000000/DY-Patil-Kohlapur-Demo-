import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Colleges & Institutes | D. Y. Patil University Kolhapur",
  description:
    "Explore 10 colleges at D. Y. Patil University Kolhapur — Medical, Nursing, Pharmacy, Engineering, Management, Hospitality and more.",
};

export default function CollegesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
