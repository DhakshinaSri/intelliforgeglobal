import React, { useRef } from 'react';
import { 
  useScroll, 
  useTransform, 
  motion, 
  useSpring 
} from 'framer-motion';
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  Zap, 
  BookOpen, 
  Globe, 
  Code,
  Layout,
  BarChart,
  ShieldCheck,
  ClipboardList,
  Headphones,
  Megaphone
} from 'lucide-react';

const OPPORTUNITIES = [
  { title: "Software Developers", icon: <Code size={16} /> },
  { title: "UI/UX Designers", icon: <Layout size={16} /> },
  { title: "Business Analysts", icon: <BarChart size={16} /> },
  { title: "QA Engineers", icon: <ShieldCheck size={16} /> },
  { title: "Project Coordinators", icon: <ClipboardList size={16} /> },
  { title: "Technical Support Specialists", icon: <Headphones size={16} /> },
  { title: "Marketing & Business Development Professionals", icon: <Megaphone size={16} /> },
];

const REASONS = [
  { title: "Professional Growth Opportunities", desc: "Structured career paths and mentorship.", icon: <TrendingUp /> },
  { title: "Collaborative Work Environment", desc: "Cross-functional teams and shared goals.", icon: <Users /> },
  { title: "Innovation-Driven Culture", desc: "Working with bleeding-edge technology.", icon: <Zap /> },
  { title: "Learning & Development Programs", desc: "Dedicated budget for certifications.", icon: <BookOpen /> },
  { title: "Global Exposure", desc: "International projects and diverse perspectives.", icon: <Globe /> },
];

const OpportunitiesSection = ({ progress }) => {
  // Section 1 recedes and fades as section 2 slides over
  const scale = useTransform(progress, [0, 0.45], [1, 0.92]);
  const opacity = useTransform(progress, [0, 0.4, 0.55], [1, 1, 0]);

  return (
    <motion.section 
      style={{ scale, opacity }}
      className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6 md:px-12 bg-white z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full pt-10 md:pt-0">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F1F6F4] text-[#114C5A] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.25em] mb-6 md:mb-8 shadow-sm border border-[#114C5A]/5">
          <Briefcase size={14} className="text-[#FF9932]" />
          Career Pathways
        </div>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1] mb-8 md:mb-12 text-[#172B36]">
          Opportunities <br />
          <span className="text-[#114C5A]/10 italic">Available Now</span>
        </h2>

        {/* Responsive Grid: 1 col on mobile, 2 on sm, 4 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 max-h-[50vh] md:max-h-none overflow-y-auto md:overflow-visible pr-2 md:pr-0">
          {OPPORTUNITIES.map((opt, i) => (
            <div
              key={i}
              className="group bg-white border border-[#114C5A]/5 p-4 md:p-5 rounded-2xl md:rounded-3xl hover:border-[#FF9932]/30 hover:shadow-xl transition-all duration-500"
            >
              <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-3">
                <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-[#F1F6F4] flex items-center justify-center text-[#114C5A] group-hover:bg-[#FF9932] group-hover:text-white transition-colors flex-shrink-0">
                  {opt.icon}
                </div>
                <span className="font-semibold text-base md:text-lg leading-tight text-[#172B36]">{opt.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const CultureSection = ({ progress }) => {

  // Section 2 slides up from the bottom
  const y = useTransform(progress, [0.4, 0.95], ["100vh", "0vh"]);

  const shadow = useTransform(
    progress,
    [0.45, 0.6],
    ["0px 0px 0px rgba(0,0,0,0)", "0px -40px 80px rgba(17,43,54,0.15)"]
  );

  return (
    <motion.section
      style={{ y, boxShadow: shadow }}
      className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6 md:px-12 bg-white z-20 border-t border-[#114C5A]/5 overflow-hidden"
    >

      <div className="max-w-6xl mx-auto w-full pt-16 md:pt-0 pb-20 md:pb-0">

        {/* Header */}
        <div className="space-y-6 md:space-y-8 mb-12">

          {/* Tag */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#F1F6F4] text-[#114C5A] text-[9px] md:text-[10px] font-bold uppercase tracking-[0.25em] shadow-sm border border-[#114C5A]/5">
            <Zap size={14} className="text-[#FF9932]" />
            Our Culture
          </div>

          {/* Heading + Description */}
          <div className="space-y-4 md:space-y-6">

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.85] text-[#172B36]">
              Why{" "}
              <span className="text-[#FF9932]">
                Join Us
              </span>
            </h2>

            <p className="text-base md:text-lg text-[#114C5A]/60 max-w-2xl leading-relaxed font-medium">
              We're building more than just software—we're building a
              global ecosystem of innovation and professional excellence.
            </p>

          </div>

        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">

          {REASONS.map((reason, i) => (

            <div
              key={i}
              className="relative flex items-center gap-4 md:gap-6 p-5 md:p-6 rounded-[20px] md:rounded-[24px] bg-[#F1F6F4]/40 hover:bg-white border border-transparent hover:border-[#114C5A]/10 transition-all duration-500 group"
            >

              {/* Icon */}
              <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white flex items-center justify-center text-[#114C5A] shadow-sm group-hover:scale-110 transition-transform">
                {React.cloneElement(reason.icon, { size: 20 })}
              </div>

              {/* Content */}
              <div className="pr-10">

                <h4 className="text-base md:text-xl font-bold text-[#172B36] tracking-tight">
                  {reason.title}
                </h4>

                <p className="text-[12px] md:text-base text-[#114C5A]/50 font-medium leading-relaxed">
                  {reason.desc}
                </p>
              </div>
              {/* Number */}
              <span className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-4xl md:text-6xl font-bold text-[#114C5A]/5 pointer-events-none group-hover:text-[#FF9932]/5 transition-colors">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default function CareerMain() {
  const containerRef = useRef(null);
  
  // Overall scroll progress (300vh total height)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress for visual fluidity
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="relative bg-white font-sans text-[#172B36] h-[300vh] selection:bg-[#FFC801]/30">
      
      {/* Background Grid - Fixed and responsive visibility */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04] md:opacity-[0.05]">
        <div className="absolute inset-0" 
             style={{ backgroundImage: 'radial-gradient(#114C5A 1.5px, transparent 0)', backgroundSize: '30px 30px' }} 
        />
      </div>

      {/* Overlapping Assembly */}
      <OpportunitiesSection progress={smoothProgress} />
      <CultureSection progress={smoothProgress} />

    </div>
  );
}