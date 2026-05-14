import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

const INDUSTRIES = [
  {
    title: "Healthcare",
    desc: "We build digital solutions for clinics, hospitals, healthcare providers, and medical support organizations.",
  },
  {
    title: "Education",
    desc: "We support educational institutions with learning platforms, management systems, and digital transformation services.",
  },
  {
    title: "Human Resources",
    desc: "We develop HR technology solutions for recruitment, employee management, payroll, and workforce automation.",
  },
  {
    title: "Retail & E-Commerce",
    desc: "We create scalable e-commerce and retail management solutions that improve customer experience and business operations.",
  },
  {
    title: "Logistics & Transportation",
    desc: "We help logistics businesses streamline operations with tracking systems, management platforms, and automation tools.",
  },
  {
    title: "Manufacturing",
    desc: "We support manufacturers with workflow automation, inventory management, and operational analytics solutions.",
  },
  {
    title: "Startups",
    desc: "We partner with startups to transform ideas into market-ready digital products.",
  }
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [radius, setRadius] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  
  const count = INDUSTRIES.length;
  const angleStep = 360 / count;

  const calculateRadius = useCallback(() => {
    const width = window.innerWidth < 640 ? 280 : 340;
    const r = Math.round((width / 2) / Math.tan(Math.PI / count)) + 120;
    setRadius(r);
  }, [count]);

  useEffect(() => {
    calculateRadius();
    window.addEventListener('resize', calculateRadius);
    
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') setCurrentIndex(prev => prev + 1);
      if (e.key === 'ArrowLeft') setCurrentIndex(prev => prev - 1);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', calculateRadius);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [calculateRadius]);

  const handleRotate = useCallback((direction) => {
    setCurrentIndex(prev => direction === 'next' ? prev + 1 : prev - 1);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleRotate('next');
    }, 5000);

    return () => clearInterval(timer);
  }, [handleRotate, isPaused]);

  const jumpTo = (index) => {
    const currentActual = ((currentIndex % count) + count) % count;
    let diff = index - currentActual;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setCurrentIndex(currentIndex + diff);
  };

  const handleTouchStart = (e) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 60) {
      handleRotate(diff > 0 ? 'next' : 'prev');
    }
    setTouchStart(null);
  };

  const activeIdx = ((currentIndex % count) + count) % count;

  return (
    <div 
      className="flex flex-col items-center min-h-screen bg-[#114C5A06] font-sans text-[#172B36] selection:bg-[#FFC801]/30"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {}
      <header className="w-full max-w-6xl px-6 pt-16 pb-8 text-center md:text-left md:flex md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F6F4] text-[#114C5A] text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF9932] animate-pulse" />
            Our Expertise
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-[#172B36] mb-6 tracking-tight">
            Industries <span className="text-[#FF9932]">We Serve</span>
          </h1>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Strategic digital transformation across key global sectors. We combine industry-specific insight with cutting-edge engineering.
          </p>
        </div>
        
        <div className="hidden md:flex gap-3 mb-2">
          <button 
            onClick={() => handleRotate('prev')}
            className="w-12 h-12 rounded-full border border-[#172B36]/10 bg-white flex items-center justify-center hover:bg-[#172B36] hover:text-white transition-all shadow-sm active:scale-95"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <button 
            onClick={() => handleRotate('next')}
            className="w-12 h-12 rounded-full border border-[#172B36]/10 bg-white flex items-center justify-center hover:bg-[#172B36] hover:text-white transition-all shadow-sm active:scale-95"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      </header>

      {}
      <main 
        className="relative w-full h-[600px] flex items-center justify-center overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ perspective: '2000px' }}
      >
        <div 
          className="relative w-[340px] h-[320px] transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
          style={{ 
            transformStyle: 'preserve-3d',
            transform: `rotateY(${-currentIndex * angleStep}deg)`
          }}
        >
          {}
          {INDUSTRIES.map((item, i) => {
            const isActive = i === activeIdx;
            return (
              <div
                key={i}
                className={`absolute inset-0 w-full h-full bg-white border rounded-[24px] p-12 flex flex-col items-start transition-all duration-700 backface-hidden ${
                  isActive 
                    ? 'border-[#114C5A] shadow-[0_30px_60px_rgba(17,76,90,0.12)] scale-105 z-10 opacity-100' 
                    : 'border-[#172B36]/10 opacity-40 z-0'
                }`}
                style={{
                  transform: `rotateY(${i * angleStep}deg) translateZ(${radius}px)`
                }}
              >
                <h3 className="text-2xl font-bold mb-4 text-[#172B36] tracking-tight">{item.title}</h3>
                
                <div className={`h-[2px] mb-6 transition-all duration-500 bg-[#114C5A] ${
                  isActive ? 'w-16' : 'w-8'
                }`} />
                
                <p className="text-[#114C5A] text-base leading-relaxed mb-8">{item.desc}</p>

              </div>
            );
          })}
        </div>
      </main>

      {}
      <footer className="w-full max-w-6xl px-6 py-12 flex flex-col items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="md:hidden">
            <button 
              onClick={() => handleRotate('prev')}
              className="w-12 h-12 rounded-full border border-[#172B36]/10 bg-white flex items-center justify-center shadow-sm"
            >
              <ChevronLeft size={20} strokeWidth={2.5} />
            </button>
          </div>

          <div className="flex gap-2">
            {INDUSTRIES.map((_, i) => (
              <button
                key={i}
                onClick={() => jumpTo(i)}
                className={`h-1 rounded-full transition-all duration-700 ${
                  i === activeIdx ? 'bg-[#FFC801] w-12' : 'bg-[#114C5A]/10 w-4'
                }`}
                aria-label={`Go to industry ${i + 1}`}
              />
            ))}
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => handleRotate('next')}
              className="w-12 h-12 rounded-full border border-[#172B36]/10 bg-white flex items-center justify-center shadow-sm"
            >
              <ChevronRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </footer>

      <style>{`
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </div>
  );
}