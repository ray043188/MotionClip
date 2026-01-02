import React from 'react';
import { ArrowUpRight, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand text-white pt-24 pb-12 px-6 md:px-12 border-t border-brand-dark">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
          <div className="max-w-2xl mb-12 md:mb-0">
            <h2 className="text-5xl md:text-8xl font-serif mb-8 leading-none text-white">
              Let's create <br/>
              <span className="italic text-brand-light/70">history.</span>
            </h2>
            <a 
              href="mailto:videoartist@kakao.com" 
              className="inline-flex items-center gap-4 text-xl md:text-2xl border-b border-white/30 pb-2 hover:text-white hover:border-white transition-all text-white/90"
            >
              videoartist@kakao.com
              <ArrowUpRight className="w-6 h-6" />
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/70">Socials</h3>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand transition-all duration-300">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand transition-all duration-300">
                {/* KakaoTalk Icon SVG */}
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="currentColor" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 3C6.48 3 2 6.48 2 10.76C2 13.52 3.86 15.93 6.64 17.26C6.54 17.65 6.16 19.06 6.07 19.38C6 19.64 6.27 19.83 6.48 19.68C6.88 19.41 9.07 17.91 10.09 17.21C10.71 17.28 11.35 17.32 12 17.32C17.52 17.32 22 13.84 22 9.56C22 5.28 17.52 3 12 3Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-brand-light/80 text-sm">
          <p>Copyright 2026. MotionClipCompany All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;