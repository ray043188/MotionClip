import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-screen bg-brand overflow-hidden">
      {/* Spline 3D Scene */}
      <div className="absolute inset-0 w-full h-full z-0 opacity-80 mix-blend-overlay">
        <iframe 
          src="https://my.spline.design/nexbotrobotcharacterconcept-Lge7SgPojOsHYNOtH8LVtUDs/" 
          frameBorder="0" 
          width="100%" 
          height="100%"
          className="w-full h-full scale-100 md:scale-105 grayscale"
          title="3D Robot Character"
        ></iframe>
        {/* Overlay to colorize the scene */}
        <div className="absolute inset-0 bg-brand/40 mix-blend-multiply pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full container mx-auto px-6 md:px-12 flex flex-col justify-end pb-32 pointer-events-none">
        <div className="max-w-4xl">
          <p className="text-white/80 uppercase tracking-[0.2em] mb-4 text-sm md:text-base animate-pulse font-medium">
            Video Production
          </p>
          <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl leading-[0.9] text-white opacity-100 mb-8 drop-shadow-lg">
            MotionClip <br />
            <span className="italic font-light text-white/90">Co.</span>
          </h1>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 right-6 md:right-12 z-20 animate-bounce">
        <a href="#work" className="flex flex-col items-center gap-2 text-white/70 hover:text-white transition-colors">
          <span className="text-[10px] uppercase tracking-widest writing-vertical-rl">Scroll</span>
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
};

export default Hero;