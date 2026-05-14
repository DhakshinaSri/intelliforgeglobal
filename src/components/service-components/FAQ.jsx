import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

const FAQ_DATA = [
  {
    question: "What services does IntelliForge Global provide?",
    answer: "We provide product development, custom software development, enterprise solutions, digital transformation services, UI/UX design, and technology consulting."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes. We work with clients across multiple countries and provide remote collaboration and support."
  },
  {
    question: "Can you develop customized software solutions?",
    answer: "Yes. We specialize in building customized solutions tailored to specific business requirements."
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Yes. We offer ongoing maintenance, upgrades, and technical support services."
  },
  {
    question: "What industries do you serve?",
    answer: "We serve healthcare, education, HR, retail, logistics, manufacturing, startups, and enterprise organizations."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section  id="faq" className="w-full bg-white py-24 px-6 font-sans selection:bg-[#FFC801]/30 overflow-hidden border-t-5 border-[#FF9932]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-19 md:gap-12 items-start">
          
          {/* Left Column: Branding & Header */}
          <div className="lg:col-span-5 sticky ">
            <div className="space-y-8">

              {/* Heading */}
              <div className="space-y-2">
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-[#172B36] leading-[0.9]">
                  Frequently{" "}
                  <span className="text-[#FF9932]">Asked</span>{" "}
                  Questions
                </h2>
              </div>

              {/* Decorative Blueprint Line */}
              <div className="flex items-center gap-4 pt-4">
                <div className="h-[1px] w-24 bg-[#114C5A]/20" />
              </div>
              
              <p className="text-gray-600 text-base md:text-lg font-normal max-w-sm leading-relaxed">
                Find clear answers to common inquiries about our global delivery model, technical expertise, and partnership standards.
              </p>
            </div>
          </div>

          {/* Right Column: Technical Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {FAQ_DATA.map((faq, index) => {
              const isActive = activeIndex === index;
              return (
                <div 
                  key={index}
                  className={`group border-b border-[#114C5A]/10 transition-all duration-500 overflow-hidden ${
                    isActive ? 'bg-[#F1F6F4]/50' : 'hover:bg-[#F1F6F4]/30'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-8 flex items-start justify-between text-left gap-6"
                  >
                    <div className="flex gap-6 items-start">
                      <span className={`text-xs font-bold pt-1 transition-colors duration-300 ${
                        isActive ? 'text-[#FF9932]' : 'text-[#114C5A]/20'
                      }`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`text-lg md:text-xl font-bold tracking-tight transition-colors duration-300 ${
                        isActive ? 'text-[#114C5A]' : 'text-[#172B36]'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`mt-1 p-1 rounded transition-all duration-300 ${
                      isActive ? 'bg-[#114C5A] text-white rotate-180' : 'bg-transparent text-[#114C5A]/40'
                    }`}>
                      {isActive ? <Minus size={18} strokeWidth={3} /> : <Plus size={18} strokeWidth={3} />}
                    </div>
                  </button>

                  <div 
                    className={`transition-all duration-500 ease-in-out ${
                      isActive ? 'max-h-96 opacity-100 mb-8' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pl-16 pr-12">
                      <div className="h-[2px] w-8 bg-[#FF9932] mb-6" />
                      <p className="text-gray-600 text-base md:text-lg font-medium leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}