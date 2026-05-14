import React from 'react';
import {
  ArrowRight,
  ShieldQuestion,
  Mail
} from 'lucide-react';

import { useNavigate } from "react-router-dom";

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

export default function EndCard() {

  const navigate = useNavigate();

  return (
    <section className="w-full bg-white py-20 px-6 font-sans overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* Main Card */}
        <div className="relative bg-[#114C5A] rounded-[2rem] overflow-hidden group shadow-2xl shadow-[#114C5A]/20">

          {/* Technical Grid Overlay */}
          <div
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(${COLORS.arctic} 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />

          {/* Decorative Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF9932] opacity-10 blur-[100px] rounded-full group-hover:opacity-20 transition-opacity duration-700" />

          {/* Full Width Content */}
          <div className="relative z-10 w-full p-10 md:p-16 lg:p-20">
            <div className="max-w-5xl space-y-10">

              {/* Heading */}
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-[0.95] tracking-tighter uppercase">
                Still Have{" "}
                <span className="text-[#FF9932]">
                  Doubts?
                </span>
              </h2>

              {/* Description */}
              <p className="text-base md:text-lg text-[#F1F6F4]/70 font-normal leading-relaxed max-w-4xl">
                Our Knowledge Base covers everything from global delivery
                models to technical stack specifications. For direct
                inquiries, connect with our consulting team and explore
                how IntelliForge Global can support your digital journey.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-5 pt-2">

                {/* FAQ Button */}
                <button
                  onClick={() => {
  navigate("/services");

  setTimeout(() => {
    const section = document.getElementById("faq");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, 100);
}}
                  className="group relative inline-flex items-center gap-4 bg-[#FF9932] px-8 py-5 text-[#114C5A] font-bold uppercase tracking-[0.2em] text-[11px] transition-all hover:bg-[#FFC801] hover:translate-y-[-2px] hover:shadow-[0_10px_40px_rgba(255,153,50,0.4)]"
                >
                  Explore FAQ
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-2"
                  />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-white/20" />
                </button>

                {/* Contact Button */}
                <button
                  onClick={() => navigate("/contact")}
                  className="group relative inline-flex items-center gap-4 border-2 border-white/20 px-8 py-5 text-white font-bold uppercase tracking-[0.2em] text-[11px] transition-all hover:bg-white hover:text-[#114C5A] hover:border-white hover:translate-y-[-2px]"
                >
                  Contact Us

                  <Mail
                    size={18}
                    className="transition-transform group-hover:scale-110"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}