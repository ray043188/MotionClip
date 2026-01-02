import React from 'react';
import { SERVICES } from '../../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-brand-light text-neutral-900 px-6 md:px-12 rounded-t-[3rem] md:rounded-t-[5rem] translate-y-[-2rem]">
      <div className="container mx-auto">
        <div className="mb-20">
          <span className="block text-brand text-sm font-bold uppercase tracking-widest mb-4">Process</span>
          <h2 className="text-4xl md:text-7xl font-serif leading-[0.95] max-w-4xl text-neutral-900">
            Translating concepts <br/>
            into <span className="italic text-brand">moving images.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-brand/10 pt-16">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 group-hover:bg-brand group-hover:text-white transition-colors duration-500 shadow-sm">
                <span className="font-serif italic text-xl">{idx + 1}</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider px-2 py-1 bg-white rounded text-neutral-500 border border-transparent group-hover:border-brand/20 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;