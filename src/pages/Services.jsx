import ServiceHero from "@/components/service-components/ServiceHero";
import ServicesList from "@/components/service-components/ServicesList";
import Industries from "@/components/service-components/Industries";
import WhyChooseUs from "@/components/service-components/WhyChooseUs";
import ProcessSection from "@/components/service-components/ProcessSection";
import TechExpertise from "@/components/service-components/TechExpertise";
import FAQ from "@/components/service-components/FAQ";

export default function Service() {
  return (
    <div className="pt-15">
      <ServiceHero />
      <ServicesList />
      <Industries />
      <WhyChooseUs />
      <ProcessSection />
      <TechExpertise />
      <FAQ />
    </div>
  );
}