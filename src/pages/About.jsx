import AboutHero from "@/components/about-components/AboutHero";
import MainSection2 from "@/components/about-components/MainSection2";
import MissionVision from "@/components/about-components/VisionMission";
import CoreValues from "@/components/about-components/CoreValues";
import EndCard from "@/components/common-components/EndCard";

export default function About() {
  return (
    <div className="pt-15">
      <AboutHero />
      <MainSection2 />
      <MissionVision />
      <CoreValues />
      <EndCard />
    </div>
  );
}