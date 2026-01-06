
import React, { useState } from 'react';
import { ArrowUpRight, CircleDollarSign, Wand2, Settings } from 'lucide-react';
import { getProjectEstimate } from '../services/geminiService';

interface HeroProps {
  onAdminClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAdminClick }) => {
  const [vision, setVision] = useState('');
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAiConsult = async () => {
    if (!vision.trim()) return;
    setIsLoading(true);
    const feedback = await getProjectEstimate(vision);
    setAiFeedback(feedback || 'Unable to generate estimate.');
    setIsLoading(false);
  };

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center pt-32 md:pt-40 overflow-hidden bg-grid">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[80vh] bg-[#004d3d] rounded-full blur-[100px] md:blur-[150px] opacity-20 -z-10"></div>
      
      <div className="max-w-4xl mx-auto text-center px-4 md:px-6 relative z-10">
        <h1 className="text-4xl md:text-8xl font-extrabold tracking-tight leading-[1.1] md:leading-tight flex flex-col items-center">
          <span className="text-gradient">Your Vision.Our</span>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-2">
            <button 
              onClick={onAdminClick}
              className="bg-[#00df82] text-black px-4 md:px-6 py-1 rounded-sm -rotate-1 md:-rotate-2 transform hover:rotate-0 hover:scale-105 transition-all duration-300 group relative"
            >
              Code.
              <Settings size={12} className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <span className="text-gradient">Your</span>
            <div className="relative inline-flex items-center">
                <span className="text-gradient">Success.</span>
                <div className="hidden sm:flex bg-[#00df82] rounded-full p-2 ml-4 items-center justify-center green-glow">
                    <CircleDollarSign className="text-black" size={32} />
                </div>
            </div>
          </div>
        </h1>

        <p className="mt-6 md:mt-8 text-gray-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed font-light px-4">
          Innovative design, sustainable practices, and exceptional craftsmanship tailored to bring your digital vision to life.
        </p>

        <div className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 w-full px-6">
          <button className="w-full sm:w-auto bg-gradient-to-r from-[#00b067] to-[#00df82] px-10 py-4 rounded-full flex items-center justify-center space-x-3 text-lg font-bold text-black green-glow transition-all hover:scale-105 active:scale-95">
            <span>BOOK A CALL</span>
            <ArrowUpRight size={24} strokeWidth={3} />
          </button>
          
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-8 py-4 rounded-full flex items-center justify-center space-x-3 text-lg font-bold border border-white/20 hover:bg-white/5 transition-all"
          >
            <span>VIEW PROJECTS</span>
          </button>
        </div>
      </div>

      <div id="ai-consult" className="mt-20 md:mt-24 w-full max-w-2xl mx-auto px-4 md:px-6 z-20">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl md:rounded-3xl p-6 md:p-8 flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-2 text-[#00df82] font-semibold text-xs md:text-sm tracking-wider uppercase">
                <Wand2 size={16} />
                <span>AI Project Architect</span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-center">Quickly validate your project idea</h3>
            <div className="w-full flex flex-col sm:flex-row gap-3">
                <input 
                    type="text" 
                    value={vision}
                    onChange={(e) => setVision(e.target.value)}
                    placeholder="e.g., 'A sustainable fintech app'"
                    className="flex-1 bg-black/40 border border-white/10 rounded-full py-3 md:py-4 px-6 focus:outline-none focus:border-[#00df82] transition-colors text-sm"
                />
                <button 
                    disabled={isLoading}
                    onClick={handleAiConsult}
                    className="bg-[#00df82] text-black h-12 md:h-14 px-8 rounded-full font-bold text-sm disabled:opacity-50 transition-all hover:opacity-90 active:scale-95"
                >
                    {isLoading ? 'ANALYZING...' : 'ANALYZE'}
                </button>
            </div>
            {aiFeedback && (
                <div className="mt-4 p-5 md:p-6 bg-black/40 border border-[#00df82]/20 rounded-2xl text-left w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <p className="text-gray-300 text-sm whitespace-pre-line leading-relaxed">
                        {aiFeedback}
                    </p>
                </div>
            )}
        </div>
      </div>

      <div className="mt-16 md:mt-20 w-full flex justify-center items-end relative h-[300px] md:h-[400px]">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop" 
          alt="Professionals" 
          className="w-full max-w-4xl object-cover h-full grayscale opacity-50 md:opacity-70"
          style={{
            maskImage: 'linear-gradient(to top, black 40%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, black 40%, transparent 100%)'
          }}
        />
      </div>
    </section>
  );
};

export default Hero;
