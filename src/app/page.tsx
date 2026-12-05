import AboutSection from '@/components/AboutSection';
import BlogPreview from '@/components/BlogPreview';
import ContactSection from '@/components/ContactSection';
import CredibilitySection from '@/components/CredibilitySection';
import FaqSection from '@/components/FaqSection';
import FinalCTA from '@/components/FinalCTA';
import Hero from '@/components/Hero';
import ProcessSection from '@/components/ProcessSection';
import ServicesSection from '@/components/ServicesSection';
import TechTools from '@/components/TechTools';
import Testimonials from '@/components/Testimonials';
import ValueProposition from '@/components/ValueProposition';
import WhyWorkWithMe from '@/components/WhyWorkWithMe';
import WorkSection from '@/components/WorkSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <ValueProposition />
      <WorkSection showViewAll />
      <TechTools />
      <ProcessSection />
      <WhyWorkWithMe />
      <CredibilitySection />
      <Testimonials />
      <FaqSection />
      <BlogPreview />
      <FinalCTA />
      <ContactSection />
    </>
  );
}

