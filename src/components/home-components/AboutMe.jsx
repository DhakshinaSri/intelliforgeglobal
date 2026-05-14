import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Static data for the 5 cards to map through
const cardData = [
  {
    id: 0,
    frontText: 'Innovation',
    backText: 'Scalable Solutions',
    frontBg: 'bg-[#114C5A]',
    backBg: 'bg-[#FFC801]',
    frontTextColor: 'text-white',
    backTextColor: 'text-black',
    spanClasses: 'col-span-2 md:col-span-2'
  },
  {
    id: 1,
    frontText: 'Integrity',
    backText: 'Client-Centric\nApproach',
    frontBg: 'bg-[#D9E8E2]',
    backBg: 'bg-[#172B36]',
    frontTextColor: 'text-black',
    backTextColor: 'text-white',
    spanClasses: 'col-span-1'
  },
  {
    id: 2,
    frontText: 'Client\nSuccess',
    backText: 'Quality\nAssurance',
    frontBg: 'bg-[#FF9932]',
    backBg: 'bg-[#F1F6F4]',
    frontTextColor: 'text-black',
    backTextColor: 'text-black',
    spanClasses: 'col-span-1'
  },
  {
    id: 3,
    frontText: 'Quality',
    backText: 'Experienced\nTeam',
    frontBg: 'bg-[#172B36]',
    backBg: 'bg-[#FF9932]',
    frontTextColor: 'text-white',
    backTextColor: 'text-black',
    spanClasses: 'col-span-1'
  },
  {
    id: 4,
    frontText: 'Collaboration',
    backText: 'Long-Term\nPartnerships',
    frontBg: 'bg-[#FFC801]',
    backBg: 'bg-[#114C5A]',
    frontTextColor: 'text-black',
    backTextColor: 'text-white',
    spanClasses: 'col-span-2 md:col-span-1'
  }
];

export default function AboutMe() {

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
        delay: i * 0.2,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  const headingWords = ["About", "Us"];

  // Array of 5 booleans representing the flipped state of each card
  const [flippedCards, setFlippedCards] = useState([false, false, false, false, false]);

  useEffect(() => {

    // Randomly flip a card every 1.8 seconds
    const interval = setInterval(() => {
      setFlippedCards((prevFlipped) => {
        const newFlipped = [...prevFlipped];
        const randomIndex = Math.floor(Math.random() * cardData.length);
        newFlipped[randomIndex] = !newFlipped[randomIndex];
        return newFlipped;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  // Flip card on hover or tap
  const handleCardInteraction = (index) => {
    setFlippedCards((prevFlipped) => {
      const newFlipped = [...prevFlipped];

      if (!newFlipped[index]) {
        newFlipped[index] = true;
      } else {
        newFlipped[index] = false;
      }

      return newFlipped;
    });
  };

  return (
    <div className="antialiased flex items-center justify-center py-14 md:py-18 bg-[#f5f5f5]">

      {/* Custom 3D Utilities */}
      <style>{`
        .perspective { perspective: 1000px; }
        .transform-3d { transform-style: preserve-3d; }

        .backface-hidden { 
          backface-visibility: hidden; 
          -webkit-backface-visibility: hidden; 
        }

        .rotate-y-180 { transform: rotateY(180deg); }

        .card-shadow {
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1),
                      0 2px 4px -1px rgba(0,0,0,0.06);
        }
      `}</style>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6">

            {/* Animated Heading */}
            {/* Character Wave Heading */}
<h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black flex">

  {"About Us".split("").map((char, index) => (
    
    <motion.span
      key={index}
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: index * 0.08,
        duration: 0.8,
        ease: "easeOut",
      }}
      viewport={{ once: false }}
      className={char === " " ? "mr-3" : ""}
    >
      {char}
    </motion.span>

  ))}

</h2>
            {/* Description */}
            <p
  className="
    text-lg
    md:text-[20px]
    leading-relaxed
    text-black
    text-justify
    max-w-xl
    font-normal
  "
>
  IntelliForge Global is a professionally managed technology
  and product development company headquartered in Chennai,
  India. Founded with a vision to create world-class digital
  solutions for businesses worldwide, we focus on delivering
  reliable, scalable, and innovative technology products
  tailored to client requirements{" "}

  <Link
    to="/about"
    className="text-[#FF9932] font-semibold hover:underline"
  >
    more...
  </Link>
</p>

          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 h-full relative">

            {cardData.map((card, index) => (

              <div
                key={card.id}
                className={`perspective ${card.spanClasses} h-32 md:h-40 rounded-xl relative cursor-pointer`}
                onMouseEnter={() => handleCardInteraction(index)}
                onClick={() => handleCardInteraction(index)}
              >

                <div
                  className={`w-full h-full duration-700 transform-3d transition-transform relative ${
                    flippedCards[index] ? 'rotate-y-180' : ''
                  }`}
                >

                  {/* Front Face */}
                  <div
                    className={`absolute inset-0 backface-hidden ${card.frontBg} rounded-xl flex items-center justify-center p-4 card-shadow`}
                  >
                    <span
                      className={`${card.frontTextColor} font-bold text-lg md:text-xl tracking-wide drop-shadow-sm text-center whitespace-pre-line`}
                    >
                      {card.frontText}
                    </span>
                  </div>

                  {/* Back Face */}
                  <div
                    className={`absolute inset-0 backface-hidden rotate-y-180 ${card.backBg} rounded-xl flex items-center justify-center p-4 card-shadow ${
                      card.backBg === 'bg-[#F1F6F4]'
                        ? 'border border-gray-200'
                        : ''
                    }`}
                  >
                    <span
                      className={`${card.backTextColor} font-bold text-lg md:text-xl tracking-wide drop-shadow-sm text-center whitespace-pre-line`}
                    >
                      {card.backText}
                    </span>
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
    </div>
  );
}