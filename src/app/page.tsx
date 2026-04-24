/**
 * Home Page — Accredian Enterprise Clone
 * AI-assisted: Page composition and component imports scaffolded with AI.
 * Manually refined: Section ordering, spacing, and semantic structure.
 *
 * This is the main landing page that assembles all section components
 * into a cohesive, professional SaaS landing experience.
 */

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Logos3 as Partners } from "@/components/blocks/logos3";
import SocialProof from "@/components/SocialProof";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import ResultsSteps from "@/components/ResultsSteps";
import CatFramework from "@/components/CatFramework";
import AudienceSegments from "@/components/AudienceSegments";
import CourseSegmentation from "@/components/CourseSegmentation";
import FAQSection from "@/components/FAQSection";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <SocialProof />
        <AccredianEdge />
        <DomainExpertise />
        <ResultsSteps />
        <CatFramework />
        <AudienceSegments />
        <CourseSegmentation />
        <Features />
        <HowItWorks />
        <Testimonials />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
