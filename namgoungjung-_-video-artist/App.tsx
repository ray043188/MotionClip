import React from 'react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Sections/Hero';
import Work from './components/Sections/Work';
import Services from './components/Sections/Services';
import About from './components/Sections/About';
import Footer from './components/Layout/Footer';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-white text-neutral-900 selection:bg-brand selection:text-white">
      <Navbar />
      <Hero />
      <div className="relative z-10 bg-white">
        <div className="container mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-neutral-100">
           <p className="text-2xl md:text-4xl font-light leading-relaxed max-w-4xl text-neutral-600">
             I am a video artist helping brands and musicians unlock their full potential through 
             <span className="font-serif italic text-brand px-2">cinematic excellence</span> 
             and avant-garde visual storytelling.
           </p>
        </div>
        <Work />
        <Services />
        <About />
      </div>
      <Footer />
    </main>
  );
};

export default App;