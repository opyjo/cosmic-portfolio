import Navbar from "@/components/portfolio/navbar";
import Hero from "@/components/portfolio/hero";
import EdTechShowcase from "@/components/portfolio/edtech-showcase";
import OtherProducts from "@/components/portfolio/other-products";
import ExperienceSection from "@/components/portfolio/experience-section";
import SkillsEducationSection from "@/components/portfolio/skills-education-section";
import ContactFooter from "@/components/portfolio/contact-footer";
import AIAssistant from "@/components/AIAssistant";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#edtech"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to EdTech portfolio
      </a>

      <Navbar />

      <main>
        <Hero />
        <EdTechShowcase />
        <OtherProducts />
        <ExperienceSection />
        <SkillsEducationSection />
      </main>

      <ContactFooter />
      <AIAssistant />
    </div>
  );
}
