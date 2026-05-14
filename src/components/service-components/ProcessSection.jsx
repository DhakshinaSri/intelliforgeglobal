import React from "react";
import { motion } from "framer-motion";

const processSteps = [
  {
    id: "01",
    title: "Requirement Analysis",
    desc: "We understand business objectives, challenges, and project expectations.",
  },

  {
    id: "02",
    title: "Planning & Strategy",
    desc: "Our team creates a structured roadmap and project plan for efficient execution.",
  },

  {
    id: "03",
    title: "Design & Development",
    desc: "We develop user-friendly, secure, and scalable digital solutions using modern technologies.",
  },

  {
    id: "04",
    title: "Testing & Quality Assurance",
    desc: "Every solution undergoes rigorous testing to ensure performance, usability, and reliability.",
  },

  {
    id: "05",
    title: "Deployment",
    desc: "We deploy applications smoothly with proper configuration and monitoring.",
  },

  {
    id: "06",
    title: "Support & Optimization",
    desc: "We provide continuous maintenance, updates, and optimization support.",
  },
];

export default function ProcessSection() {
  // Variants for heading text wave
  const waveContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const waveItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  return (
    <section className="w-full bg-[#FF9A3206] py-24 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <div className="text-center mb-16 lg:mb-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FF9A32]/30 bg-[#f8f9fb] mb-4 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF9A32] animate-pulse"></span>
            <span className="text-[14px] font-semibold text-[#FF9A32] uppercase tracking-wider">
              How We Work
            </span>
          </motion.div>
          
          <motion.h2
            variants={waveContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-black font-bold text-[36px] sm:text-[45px] md:text-[55px] leading-tight"
          >
            <motion.span variants={waveItemVariants} className="inline-block">Our</motion.span>{" "}
            <span className="text-[#FF9A32]">
              <motion.span variants={waveItemVariants} className="inline-block">Process</motion.span>
            </span>
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative w-full max-w-5xl mx-auto">
          {processSteps.map((step, index) => {
            const isEven = index % 2 === 0;
            const isLast = index === processSteps.length - 1;

            return (
              <div 
                key={index} 
                className={`relative flex w-full ${isLast ? "pb-0" : "pb-16 md:pb-24"}`}
              >
                {/* SVG Curved Path connecting to the next node 
                  - Desktop: Alternates curving right ')' and left '('
                  - Mobile: Straight vertical line down the left side
                */}
                {!isLast && (
                  <div className="absolute top-6 left-8 md:left-1/2 -translate-x-1/2 w-8 md:w-64 h-full z-0">
                    
                    {/* Desktop Curved Zigzag */}
                    <svg 
                      className="hidden md:block w-full h-full overflow-visible" 
                      viewBox="0 0 100 100" 
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d={isEven 
                          ? "M 50 0 C 100 30, 100 70, 50 100" // Curves Right
                          : "M 50 0 C 0 30, 0 70, 50 100"     // Curves Left
                        }
                        fill="transparent"
                        stroke="#FF9A32"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.4 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                    </svg>

                    {/* Mobile Straight Line */}
                    <svg 
                      className="block md:hidden w-full h-full overflow-visible" 
                      viewBox="0 0 10 100" 
                      preserveAspectRatio="none"
                    >
                      <motion.path
                        d="M 5 0 L 5 100"
                        fill="transparent"
                        stroke="#2f66c9"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        vectorEffect="non-scaling-stroke"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.4 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>
                )}

                {/* Step Node (Circle) */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                  className="absolute top-0 left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 bg-white border-[3px] border-[#FF9A32] rounded-full flex items-center justify-center z-20 shadow-[0_0_15px_rgba(47,102,201,0.2)]"
                >
                  <span className="text-[#FF9A32] font-bold text-sm">
                    {step.id}
                  </span>
                </motion.div>

                {/* Card Container - Alternates sides on Desktop, always right on Mobile */}
                <div 
                  className={`w-full flex ${isEven ? "md:justify-start" : "md:justify-end"}`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
                    // Mobile width accounts for the left-aligned node. Desktop width is exactly 50% minus padding for the center node.
                    className={`
                      w-full pl-24 pr-4 md:px-0 md:w-1/2 relative
                      ${isEven ? "md:pr-16 lg:pr-24" : "md:pl-16 lg:pl-24"}
                    `}
                  >
                    {/* Content Card */}
                    <div className="bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-8 sm:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-shadow duration-300 relative overflow-hidden group">
                      
                      {/* Big Background Number */}
                      <span className="absolute -top-4 -right-2 text-[100px] font-bold text-[#FF9A32] opacity-15 select-none transition-transform duration-500 group-hover:scale-110">
                        {step.id}
                      </span>

                      <div className="relative z-10">
                        <h3 className="text-black font-bold text-[20px] sm:text-[24px] mb-4">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 text-base md:text-lg leading-[1.6] tracking-wide text-justify md:text-left">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}