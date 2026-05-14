import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

import BgImage from "@/assets/herobackground.jpg";
import PeoplePng from "@/assets/people.png";
import Logo from "@/assets/intelliforgeLogo.png";

export default function HeroSection() {

  const navigate = useNavigate();

  // Wave Animation
  const waveText = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.12,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  // Split by words
  const headingWords = [
    "Human-Centered",
    "Product",
    "Engineering",
    "&",
    "Digital",
    "Transformation",
    "Company",
  ];

  return (
    <section className="relative w-full min-h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={BgImage}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Extra Gradient Shade */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center h-full min-h-screen">

        {/* Left Content */}
        <div className="w-full lg:w-1/2 text-white pt-28 lg:pt-0">

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-6"
          >
            <img
              src={Logo}
              alt="Company Logo"
              className="w-8 h-8 object-contain"
            />

            <p className="text-lg md:text-xl font-semibold tracking-wide text-[#FF9A32]">
              IntelliForge Global
            </p>
          </motion.div>

          {/* Animated Heading */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight flex flex-wrap gap-x-3">

            {headingWords.map((word, index) => (
              <motion.span
                key={index}
                custom={index}
                variants={waveText}
                initial="hidden"
                animate="visible"
                className={
                  word === "Digital" || word === "Transformation"
                    ? "text-[#FF9A32]"
                    : ""
                }
              >
                {word}
              </motion.span>
            ))}

          </h1>

          {/* Sub Text */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="mt-10 text-xl md:text-2xl font-semibold"
          >
            Chennai, India | Serving Global Clients
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="flex flex-wrap gap-5 mt-10"
          >

            {/* FAQ Button */}
            <button
              onClick={() => {
                navigate("/services");
              }}
              className="group relative inline-flex items-center gap-4 bg-[#FF9932] px-8 py-5 text-[#114C5A] font-bold uppercase tracking-[0.2em] text-[11px] transition-all hover:bg-[#FFC801] hover:translate-y-[-2px] hover:shadow-[0_10px_40px_rgba(255,153,50,0.4)]"
            >
              Explore Services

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

          </motion.div>
          {/* Careers Link */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 2.6, duration: 0.8 }}
  className="mt-8"
>
  <button
    onClick={() => navigate("/careers")}
    className="group inline-flex items-center gap-3 text-white/80 hover:text-[#FF9A32] transition-all duration-300"
  >
    <span className="text-sm md:text-base font-semibold tracking-wide uppercase">
      Explore Career Paths
    </span>

    <ArrowRight
      size={18}
      className="transition-transform duration-300 group-hover:translate-x-2"
    />
  </button>
</motion.div>

        </div>

        {/* Right PNG Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="w-full lg:w-1/2 flex justify-center lg:absolute lg:bottom-0 lg:right-10 mt-10 lg:mt-0"
        >
          <img
            src={PeoplePng}
            alt="People"
            className="h-88 sm:h-[32rem] lg:h-120 object-contain"
          />
        </motion.div>

      </div>
    </section>
  );
}