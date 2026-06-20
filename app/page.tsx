import HeroSection from "@/components/home/HeroSection";
import AccreditationsStrip from "@/components/home/AccreditationsStrip";
import CollegesGrid from "@/components/home/CollegesGrid";
import WhyDYP from "@/components/home/WhyDYP";
import StudentLife from "@/components/home/StudentLife";
import NewsEvents from "@/components/home/NewsEvents";
import ScholarshipSection from "@/components/home/ScholarshipSection";
import CtaBand from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AccreditationsStrip />
      <CollegesGrid />
      <WhyDYP />
      <StudentLife />
      <NewsEvents />
      <ScholarshipSection />
      <CtaBand />
    </>
  );
}
