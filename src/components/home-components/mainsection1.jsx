import { motion } from "framer-motion";

export default function MainSection1() {

  // Word Wave Animation
  const waveText = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  const headingWords = [
    "Building",
    "Intelligent",
    "Digital",
    "Products",
    "for",
    "Global",
    "Businesses",
  ];

  return (
    <section className="w-full bg-white py-24 px-6 md:px-12">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-5xl flex flex-wrap gap-x-4">
          
          {headingWords.map((word, index) => (
            <motion.span
              key={index}
              custom={index}
              variants={waveText}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={
                word === "Digital" ||
                word === "Products" ||
                word === "Global" ||
                word === "Businesses"
                  ? "text-[#FF9A32]"
                  : ""
              }
            >
              {word}
            </motion.span>
          ))}

        </h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          viewport={{ once: true }}
          className="
            mt-14
            max-w-3xl
            text-base
            md:text-[18px]
            leading-relaxed
            text-black
            text-justify
          "
        >
          IntelliForge Global is a Chennai-based technology company
          specializing in product engineering, software development,
          enterprise solutions, and digital transformation services for
          clients across the globe. We help startups, enterprises,
          educational institutions, healthcare providers, HR firms, and
          growing businesses build scalable digital products with
          innovation, quality, and reliability.
        </motion.p>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <p className="text-xl md:text-3xl leading-tight font-medium max-w-6xl">
            “We combine human creativity, business understanding, and
            modern technology to deliver impactful solutions that solve
            real-world challenges.”
          </p>
        </motion.div>
      </div>
    </section>
  );
}