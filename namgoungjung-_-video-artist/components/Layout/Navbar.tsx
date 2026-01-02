import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center">
        {/* Logo */}
        <a href="#" className={`text-2xl font-bold font-sans tracking-tighter uppercase z-50 transition-colors ${isScrolled ? 'text-brand' : 'text-white'}`}>
          MotionClip<span className={`${isScrolled ? 'text-neutral-800' : 'text-neutral-300'}`}>.</span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;