import React from 'react';
import { motion } from "framer-motion";

export default function MissionVision() {

  // Character Wave Animation
  const waveText = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="w-full relative bg-[#114C5A]">
      
      {/* Mission Section */}
      <div 
        className="w-full bg-white pt-20 pb-32 md:pt-28 md:pb-40 px-6 lg:px-12 relative z-10"
        style={{
          clipPath:
            'polygon(0 0, 100% 0, 100% calc(100% - 5vw), 50% 100%, 0 calc(100% - 5vw))'
        }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          
          {/* Heading */}
          <div className="md:col-span-5 lg:col-span-4 flex md:justify-center">

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-wide flex">

              {"Mission".split("").map((char, index) => (

                <motion.span
                  key={index}
                  custom={index}
                  variants={waveText}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  className={char === " " ? "mr-2" : ""}
                >
                  {char}
                </motion.span>

              ))}

            </h2>

          </div>
          
          {/* Content */}
          <div className="md:col-span-7 lg:col-span-8">
            <p className="text-gray-900 text-lg md:text-lg lg:text-xl font-medium leading-relaxed max-w-2xl">
              To empower businesses worldwide through innovative technology
              solutions, ethical practices, and customer-focused digital
              transformation services.
            </p>
          </div>
          
        </div>
      </div>

      {/* Vision Section */}
      <div className="w-full pt-12 pb-24 md:pt-16 md:pb-32 px-6 lg:px-12">
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
          
          {/* Heading */}
          <div className="md:col-span-5 lg:col-span-4 flex md:justify-center">

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-wide flex">

              {"Vision".split("").map((char, index) => (

                <motion.span
                  key={index}
                  custom={index}
                  variants={waveText}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  className={char === " " ? "mr-2" : ""}
                >
                  {char}
                </motion.span>

              ))}

            </h2>

          </div>
          
          {/* Content */}
          <div className="md:col-span-7 lg:col-span-8">
            <p className="text-white text-lg md:text-lg lg:text-xl font-medium leading-relaxed max-w-2xl">
              To become a globally trusted technology partner known for
              quality, innovation, integrity, and long-term client
              relationships.
            </p>
          </div>
          
        </div>
      </div>

    </section>
  );
}