import React from 'react';
import ServicesList from "@/components/service-components/ServicesList";
import Button from "@/components/common-components/Buttons";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

export default function ServicesIntro() {

  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-white py-24 px-6 font-sans overflow-hidden">

      {/* Structural Background Decor */}
      <div
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(${COLORS.nocturnal} 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Main Content */}
        <div className="max-w-4xl space-y-8">

          {/* Tag */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F1F6F4] border border-[#114C5A]/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9932] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9932]"></span>
            </span>

            <span className="text-[10px] font-bold text-[#114C5A] uppercase tracking-[0.3em]">
              Our Services
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-6">

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#172B36] leading-[1.1] tracking-tighter">
              Architecting{" "}
              <span className="text-[#FF9932]">Digital</span> Excellence
            </h2>

            <div className="h-[2px] w-24 bg-[#114C5A]" />

          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-[#114C5A]/80 font-medium leading-relaxed tracking-tight max-w-3xl">
            At IntelliForge Global, we don't just build software—we engineer
            transformative digital ecosystems that bridge the gap between
            complex business challenges and global market opportunities.
          </p>

          {/* CTA Button */}
          <div>
            <Button
              variant="primary"
              icon={ArrowRight}
              onClick={() => navigate("/services")}
            >
              Learn More
            </Button>
          </div>

        </div>

      </div>

      {/* Aesthetic Metadata Marker */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="flex items-center gap-4 opacity-20 rotate-90 origin-right translate-y-[-100%]">
          <div className="h-[1px] w-12 bg-[#114C5A]" />

          <span className="text-[9px] font-bold text-[#114C5A] uppercase tracking-[0.5em]">
            System_v.2026_Services_Init
          </span>
        </div>
      </div>

      {/* Services List */}
      <ServicesList />

    </section>
  );
}