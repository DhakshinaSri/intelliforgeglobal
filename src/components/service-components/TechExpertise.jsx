import React, { useState } from 'react';
import { 
  Database, 
  Cloud, 
  Terminal, 
  Layers,
  ChevronRight,
  Globe,
  ArrowDown,
  Cpu
} from 'lucide-react';

const COLORS = {
  arctic: '#F1F6F4',
  forsythia: '#FFC801',
  nocturnal: '#114C5A',
  mystic: '#D9E8E2',
  saffron: '#FF9932',
  oceanic: '#172B36',
};

const TECH_STACK = [
  {
    category: "Frontend Technologies",
    icon: <Globe size={24} />,
    color: COLORS.saffron,
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Angular", "Vue.js"]
  },
  {
    category: "Backend Technologies",
    icon: <Terminal size={24} />,
    color: COLORS.nocturnal,
    skills: ["Python", "Java", "PHP", "Node.js", ".NET"]
  },
  {
    category: "Database Technologies",
    icon: <Database size={24} />,
    color: COLORS.forsythia,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server"]
  },
  {
    category: "Cloud & DevOps",
    icon: <Cloud size={24} />,
    color: COLORS.oceanic,
    skills: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "CI/CD Pipelines"]
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState(0);

  // Toggle logic: If the category is already active, close it (set to null)
  const handleCategoryClick = (idx) => {
    setActiveCategory(activeCategory === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-white text-[#172B36] p-4 md:p-12 selection:bg-[#FFC801]/30">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-24">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-none mb-6">
          Technology{" "}
          <span className="text-[#114C5A]">Expertise</span>
        </h2>
        <div className="w-24 h-1 bg-[#FFC801]" />
      </div>

      {}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Side: Category Selection & Mobile Inline Expansion */}
        <div className="lg:col-span-5 space-y-4">
          {TECH_STACK.map((item, idx) => (
            <div key={idx} className="flex flex-col">
              <div 
                onClick={() => handleCategoryClick(idx)}
                className={`group relative cursor-pointer p-6 md:p-8 rounded-2xl border-2 transition-all duration-500 overflow-hidden ${
                  activeCategory === idx 
                    ? 'border-[#114C5A] bg-[#114C5A] text-white shadow-xl translate-x-2' 
                    : 'border-[#F1F6F4] bg-white hover:border-[#114C5A]/30'
                }`}
              >
                {/* Background Number Accent */}
                <span className={`absolute -right-4 -bottom-8 text-9xl font-bold transition-opacity duration-500 pointer-events-none ${
                  activeCategory === idx ? 'opacity-10 text-white' : 'opacity-[0.03] text-[#114C5A]'
                }`}>
                  0{idx + 1}
                </span>
                
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4 md:gap-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${
                      activeCategory === idx ? 'bg-white text-[#114C5A]' : 'bg-[#F1F6F4] text-[#114C5A]/40'
                    }`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold tracking-tight">{item.category}</h3>
                    </div>
                  </div>
                  
                  {/* Desktop Indicator */}
                  <ChevronRight 
                    className={`transition-transform duration-500 hidden lg:block ${
                      activeCategory === idx ? 'rotate-90 text-[#FFC801]' : 'group-hover:translate-x-2 text-[#114C5A]/20'
                    }`} 
                  />
                  
                  {/* Mobile Toggle Indicator */}
                  <ArrowDown
                    className={`transition-transform duration-500 lg:hidden ${
                      activeCategory === idx ? 'rotate-180 text-[#FFC801]' : 'text-[#114C5A]/20'
                    }`}
                    size={20}
                  />
                </div>
              </div>

              {}
              <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
                activeCategory === idx ? 'max-h-[800px] opacity-100 mt-4 mb-8' : 'max-h-0 opacity-0'
              }`}>
                <div className="bg-[#F1F6F4] rounded-2xl p-6 grid grid-cols-1 gap-3">
                  {item.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="bg-white p-4 rounded-xl border border-[#114C5A]/5 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#114C5A]">{skill}</span>
                      <span className="text-[10px] font-bold text-[#114C5A]/20">0{sIdx + 1}</span>
                    </div>
                  ))}

                  <div className="flex items-center justify-center border-2 border-dashed border-[#114C5A]/10 rounded-xl p-6 opacity-40">
                    <Layers className="text-[#114C5A]/20" size={32} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {}
        <div className="hidden lg:block lg:col-span-7 bg-[#F1F6F4] rounded-[32px] p-12 min-h-[550px] sticky top-12 relative overflow-hidden">
          {/* Blueprint Grid Background */}
          <div className="absolute inset-0 opacity-[0.03]" 
               style={{ backgroundImage: 'radial-gradient(#114C5A 1px, transparent 0)', backgroundSize: '30px 30px' }} 
          />

          <div className="relative z-10 h-full flex flex-col">
            {activeCategory !== null ? (
              <>
                <div className="flex items-center gap-4 mb-12">
                   <div className="w-10 h-px bg-[#114C5A]" />
                   <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#114C5A]/40">
                     Detailed Stack View / 0{activeCategory + 1}
                   </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {TECH_STACK[activeCategory].skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx} 
                      className="bg-white p-6 rounded-2xl border border-[#114C5A]/5 flex items-center justify-between group/skill hover:border-[#FF9932]/30 transition-all duration-300"
                    >
                      <span className="text-base font-bold text-[#114C5A]">{skill}</span>
                      <span className="text-[10px] font-bold text-[#114C5A]/10 group-hover/skill:text-[#FF9932]/40 transition-colors">
                        0{sIdx + 1}
                      </span>
                    </div>
                  ))}

                </div>
              </>
            ) : (
              /* Idle State View */
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm">
                  <Terminal className="text-[#114C5A]/20" size={32} />
                </div>
                <h4 className="text-xl font-bold text-[#114C5A]/40 mb-2">Technical Matrix Idle</h4>
                <p className="text-sm text-[#114C5A]/30 max-w-xs">Select a stack category from the left to initialize the technical blueprint view.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}