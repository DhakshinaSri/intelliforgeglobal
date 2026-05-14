import React from 'react';
import { 
  Handshake, 
  Heart, 
  Users2, 
  Clock, 
  Globe2, 
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  Users
} from 'lucide-react';

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

const ENGAGEMENT_MODELS = [
  {
    title: "Dedicated Development Team",
    desc: "A full team dedicated to your project requirements.",
    icon: <Users2 size={24} />,
  },
  {
    title: "Fixed Cost Projects",
    desc: "Clearly defined scope, timelines, and budget.",
    icon: <Clock size={24} />,
  },
  {
    title: "Offshore Development Support",
    desc: "Cost-effective and scalable remote development services.",
    icon: <Globe2 size={24} />,
  },
  {
    title: "Technology Consulting",
    desc: "Expert guidance for digital transformation and business technology planning.",
    icon: <Lightbulb size={24} />,
  }
];

const CSR_PILLARS = [
  { title: "Skill Development", icon: <Sparkles size={18} /> },
  { title: "Educational Empowerment", icon: <GraduationCap size={18} /> },
  { title: "Digital Literacy", icon: <ShieldCheck size={18} /> },
  { title: "Community Initiatives", icon: <Users size={18} /> },
];

const EngagementSection = () => {
  return (
    <section className="w-full py-24 px-6 md:px-12 bg-white border-b border-[#F1F6F4]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F1F6F4] text-[#114C5A] text-[10px] font-bold uppercase tracking-[0.3em] mb-6 shadow-sm border border-[#114C5A]/5">
              <Handshake size={14} className="text-[#FF9932]" />
              Strategic Partnerships
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.9] text-[#172B36]">
              Client {" "}
              <span className="text-[#FF9932]">Engagement Model</span>
            </h2>
          </div>
          <p className="text-lg text-[#114C5A]/60 max-w-sm font-medium leading-relaxed">
            Tailored collaborative frameworks designed to align with your business goals and operational scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ENGAGEMENT_MODELS.map((model, i) => (
            <div 
              key={i}
              className="group p-8 rounded-[32px] bg-white border border-[#114C5A]/5 hover:border-[#114C5A] transition-all duration-500 hover:shadow-2xl hover:shadow-[#114C5A]/10 relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#F1F6F4] flex items-center justify-center text-[#114C5A] group-hover:bg-[#114C5A] group-hover:text-white transition-all duration-500 mb-6">
                  {model.icon}
                </div>
                <h3 className="text-xl font-bold text-[#172B36] mb-4 leading-tight">{model.title}</h3>
                <p className="text-sm text-[#114C5A]/60 font-medium leading-relaxed mb-8">{model.desc}</p>

              </div>
              <span className="absolute -right-4 -bottom-4 text-8xl font-bold text-[#114C5A]/5 pointer-events-none transition-colors group-hover:text-[#FF9932]/10">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CSRSection = () => {
  return (
    <section className="w-full py-32 px-6 md:px-12 bg-white relative overflow-hidden">

      {/* Subtle blueprint grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#114C5A 1.5px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header Section */}
        <div className="space-y-8 mb-16">

          {/* Tag */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F1F6F4] text-[#114C5A] text-[10px] font-bold uppercase tracking-[0.3em] shadow-sm border border-[#114C5A]/5">
            <Heart size={14} className="text-[#FF9932]" />
            Social Impact
          </div>

          {/* Heading */}
          <div className="space-y-6">

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-[#172B36]">
              Corporate{" "}
              <span className="text-[#FF9932]">
                Responsibility
              </span>
            </h2>

            <div className="w-24 h-2 bg-[#FF9932]" />

          </div>

        </div>

        {/* Content Below Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left Content */}
          <div className="space-y-10">

            <div className="relative pl-0 lg:pl-10 border-l-0 lg:border-l-4 border-[#114C5A]/10">

              <p className="text-2xl md:text-3xl text-[#114C5A]/80 leading-relaxed font-medium">
                At{" "}
                <span className="text-[#172B36] font-bold">
                  IntelliForge Global
                </span>,
                we believe technology should contribute{" "}
                <span className="text-[#FF9932] font-bold italic">
                  positively
                </span>{" "}
                to society.
              </p>

              <p className="mt-6 text-lg text-[#114C5A]/60 leading-relaxed">
                We support skill development initiatives,
                educational empowerment, digital literacy
                programs, and community-focused technology initiatives.
              </p>

            </div>

          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {CSR_PILLARS.map((pillar, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 rounded-2xl bg-[#F1F6F4]/50 border border-transparent hover:border-[#FF9932]/20 hover:bg-white transition-all duration-300 shadow-sm"
              >

                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#FF9932]">
                  {pillar.icon}
                </div>

                <span className="font-bold text-[#172B36] tracking-tight text-sm uppercase">
                  {pillar.title}
                </span>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default function CareerMain2() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#172B36] selection:bg-[#FFC801]/30">
      
      {/* Engagement Models Section - Standard vertical scroll */}
      <EngagementSection />

      {/* Corporate Social Responsibility Section - Standard vertical scroll */}
      <CSRSection />

    </div>
  );
}