import HeroSection from "@/components/home-components/HeroSection";
import MainSection1 from "@/components/home-components/mainsection1";
import AboutMe from "@/components/home-components/AboutMe";
import ServicesIntro from "@/components/home-components/ServicesIntro";
import WhyChooseUs from "@/components/service-components/WhyChooseUs";
import CareersSection from "@/components/home-components/CareersSection";
import CareersDivider from "@/components/home-components/CareesDivider";
import CareerMain2 from "@/components/careers-components/CareerMain2";
import EndCard from "@/components/common-components/EndCard";

export default function Home() {
  return (
    <div className="pt-12">
      <HeroSection />
      <MainSection1 />
      <AboutMe />
      <ServicesIntro />
      <WhyChooseUs />
      <CareersSection />
      <CareersDivider />
      <CareerMain2 />
      <EndCard />
    </div>
  );
}