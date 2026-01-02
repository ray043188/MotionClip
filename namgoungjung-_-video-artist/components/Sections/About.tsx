import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-white text-neutral-900 py-24 md:py-32 px-6 md:px-12">
      <div className="container mx-auto flex flex-col md:flex-row gap-16 md:gap-24 items-center">
        <div className="w-full md:w-1/2">
          <div className="relative aspect-[3/4] md:aspect-square overflow-hidden rounded-2xl shadow-xl">
             <div className="absolute inset-0 bg-brand/10 z-10 mix-blend-multiply pointer-events-none"></div>
             <img 
              src="https://images.unsplash.com/photo-1535295972055-1c762f4483e5?q=80&w=2574&auto=format&fit=crop" 
              alt="Studio Setup" 
              className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
        
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-serif text-neutral-900 mb-8 leading-tight">
            Capturing the <br/>
            <span className="italic text-brand">unseen.</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-8">
            I am a video artist and director based in Tokyo, dedicated to exploring the boundaries of motion, sound, and narrative. My work blends traditional cinematic techniques with experimental digital art to create immersive visual experiences that leave a lasting impact.
          </p>
          <div className="grid grid-cols-2 gap-8 border-t border-neutral-200 pt-8">
             <div>
               <span className="block text-4xl font-serif text-brand mb-1">50+</span>
               <span className="text-xs uppercase tracking-widest text-neutral-400">Films Produced</span>
             </div>
             <div>
               <span className="block text-4xl font-serif text-brand mb-1">12</span>
               <span className="text-xs uppercase tracking-widest text-neutral-400">Festival Awards</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;