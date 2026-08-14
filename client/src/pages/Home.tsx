import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedIn from "@/components/FeaturedIn";
import TrustBar from "@/components/TrustBar";
import PainPoints from "@/components/PainPoints";
import LeadQualification from "@/components/LeadQualification";
import Solutions from "@/components/Solutions";
import WorkflowDemo from "@/components/WorkflowDemo";
import AutomationShowcase from "@/components/AutomationShowcase";
import DemoVideos from "@/components/DemoVideos";
import CaseStudies from "@/components/CaseStudies";
import ROICalculator from "@/components/ROICalculator";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedIn />
      <TrustBar />
      <PainPoints />
      <LeadQualification />
      <Solutions />
      <WorkflowDemo />
      <AutomationShowcase />
      <DemoVideos />
      <CaseStudies />
      <ROICalculator />
      <Pricing />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
