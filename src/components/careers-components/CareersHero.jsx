import { motion } from "framer-motion";
import CareerImg from "@/assets/career-img2.png";

export default function CareersHero() {
  return (
    <section className="w-full px-6 md:px-30 py-20 bg-white overflow-hidden border-b-6 border-[#FF9A3220]">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side - Title + Description */}
        <div className="flex-1 space-y-6 text-left">
          
          <motion.h2
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-[#FF9A32] text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
          >
            Build Your Future{" "}
            <span className="text-black">
              With IntelliForge Global
            </span>
          </motion.h2>

          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "100px", opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-1.5 bg-[#FF9A32] rounded"
          />

          {/* Description */}
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: true }}
            className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl"
          >
            We are always looking for talented professionals who are passionate
            about technology, innovation, and digital transformation.
          </motion.p>
        </div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ amount: 0.3, once: true }}
          className="flex-1 flex justify-center"
        >
          <img
            src={CareerImg}
            alt="Career"
            className="w-100 max-w-md lg:max-w-lg object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}