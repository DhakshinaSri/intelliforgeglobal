import { motion } from "framer-motion";
import BgImage from "@/assets/aboutus-img.png"; 

export default function ServiceHero() {
  return (
    <section
      className="w-full relative bg-fixed bg-center bg-cover"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative flex items-center justify-center px-6 md:px-20 lg:px-32 py-28">
        <div className="flex flex-col items-center text-center max-w-3xl">

          <motion.h2
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-4xl sm:text-3xl md:text-4xl font-bold text-white pb-6"
          >
            Our Services
          </motion.h2>
        </div>
      </div>
    </section>
  );
}