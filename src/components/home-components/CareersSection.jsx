import React from 'react';
import { ArrowRight, Users, Code2, Globe } from 'lucide-react';
import Button from "@/components/common-components/Buttons";
import { useNavigate } from "react-router-dom";

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

export default function CareersSection() {

  const navigate = useNavigate();

  return (
    <section className="relative w-full bg-[#114C5A] py-24 px-6 overflow-hidden">

      {/* Technical Blueprint Background Overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${COLORS.arctic} 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />

      {/* Geometric Accent Line */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Main Content */}
          <div className="lg:col-span-12 space-y-12">

            {/* Pill Tag */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#FF9932] shadow-[0_0_8px_#FF9932]"></span>

              <span className="text-[10px] font-bold text-white/80 uppercase tracking-[0.3em]">
                Career Path
              </span>
            </div>

            {/* Heading + Description */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

              {/* Left Side */}
              <div className="space-y-8">

                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.9] tracking-tighter uppercase">
                  Forge Your <br />
                  <span className="text-[#FF9932]">Future</span> With Us
                </h2>

                {/* CTA Button */}
                <div>
                  <Button
                    variant="primary"
                    icon={ArrowRight}
                    onClick={() => navigate("/careers")}
                  >
                    Explore Careers
                  </Button>
                </div>

              </div>

              {/* Right Side Description */}
              <div className="flex items-start">

                <p className="text-lg md:text-2xl text-[#F1F6F4]/70 font-medium leading-relaxed border-l-2 border-[#FF9932] pl-8 max-w-2xl">
                  We are assembling a global team of visionaries and engineers
                  to architect the next generation of enterprise ecosystems.
                  Your expertise is the fuel for our innovation.
                </p>

              </div>

            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pt-2">

              {/* Point 1 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#FF9932]">
                  <Globe size={16} />

                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Market
                  </span>
                </div>

                <p className="text-white font-bold uppercase tracking-tight">
                  Global Impact
                </p>
              </div>

              {/* Point 2 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#FF9932]">
                  <Code2 size={16} />

                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Stack
                  </span>
                </div>

                <p className="text-white font-bold uppercase tracking-tight">
                  Modern Tech
                </p>
              </div>

              {/* Point 3 */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#FF9932]">
                  <Users size={16} />

                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                    Culture
                  </span>
                </div>

                <p className="text-white font-bold uppercase tracking-tight">
                  Elite Mentorship
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}