import { motion } from "framer-motion";

import ApproachImg1 from "@/assets/aboutimg1.jpg"; 
import ApproachImg2 from "@/assets/aboutimg2.jpg"; 

export default function MainSection2() {

  // Bento Grid Animation
  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Box Animation
  const boxVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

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
    <section className="w-full bg-white py-20 px-5 sm:px-8 md:px-12 lg:px-20 overflow-hidden">

      <div className="max-w-7xl mx-auto">
        
        {/* Bento Grid */}
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
        >
          
          {/* Box 1 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-2 bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-8 sm:p-12 flex flex-col justify-center hover:shadow-xl transition-shadow duration-300"
          >

            {/* Animated Heading */}
            <h2 className="text-black font-bold leading-[1.1] text-[32px] sm:text-[40px] md:text-[48px] mb-6 flex flex-wrap">

              {"Who We Are".split("").map((char, index) => (

                <motion.span
                  key={index}
                  custom={index}
                  variants={waveText}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  className={
                    char === " "
                      ? "mr-3"
                      : "text-black"
                  }
                >
                  {char}
                </motion.span>

              ))}

            </h2>
            
            <p className="text-black leading-[1.6] tracking-wide text-[15px] sm:text-[17px] md:text-[18px]">
              IntelliForge Global is a professionally managed technology
              and product development company headquartered in Chennai,
              India. Founded with a vision to create world-class digital
              solutions for businesses worldwide, we focus on delivering
              reliable, scalable, and innovative technology products
              tailored to client requirements.
            </p>

          </motion.div>

          {/* Image 1 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 bg-gray-100 rounded-[2rem] overflow-hidden relative min-h-[250px] group hover:shadow-xl transition-shadow duration-300"
          >
            <img 
              src={ApproachImg1} 
              alt="Planning and Strategy" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Box 3 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 bg-[#114C5A] text-white rounded-[2rem] p-8 sm:p-10 flex flex-col justify-center hover:shadow-xl transition-shadow duration-300"
          >

            {/* Animated Heading */}
            <h3 className="font-bold text-[20px] sm:text-[22px] mb-4 flex items-center gap-1 flex-wrap">

              <span className="w-2 h-2 rounded-full bg-white opacity-80 mr-2"></span>

              {"We Believe".split("").map((char, index) => (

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

            </h3>

            <p className="leading-[1.6] tracking-wide text-[14px] sm:text-[15px] text-white/90">
              Our strength lies in understanding business challenges and
              converting them into practical technology solutions that
              improve operational efficiency, customer engagement, and
              business growth.
            </p>

          </motion.div>

          {/* Image 2 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 bg-gray-100 rounded-[2rem] overflow-hidden relative min-h-[250px] group hover:shadow-xl transition-shadow duration-300"
          >
            <img 
              src={ApproachImg2} 
              alt="Development Process" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Box 5 */}
          <motion.div
            variants={boxVariants}
            className="md:col-span-1 md:col-start-2 lg:col-start-3 bg-[#f8f9fb] border border-gray-100 rounded-[2rem] p-8 sm:p-10 flex flex-col justify-center hover:shadow-xl transition-shadow duration-300"
          >

            {/* Animated Heading */}
            <h3 className="font-bold text-black text-[20px] sm:text-[22px] mb-4 flex items-center gap-1 flex-wrap">

              <span className="w-2 h-2 rounded-full bg-[#FF9A32] mr-2"></span>

              {"Our Team".split("").map((char, index) => (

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

            </h3>

            <p className="text-black leading-[1.6] tracking-wide text-[14px] sm:text-[15px]">
              With a dedicated team of developers, designers, analysts,
              consultants, and project managers, we work closely with
              organizations of all sizes - from startups to established
              enterprises - helping them navigate digital transformation
              with confidence.
            </p>

          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}