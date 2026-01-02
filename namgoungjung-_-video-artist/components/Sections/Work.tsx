import React from 'react';
import { PROJECTS } from '../../constants';
import ProjectCard from '../UI/ProjectCard';
import { ArrowRight } from 'lucide-react';

const Work: React.FC = () => {
  return (
    <section id="work" className="py-24 md:py-40 bg-white px-6 md:px-12">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 md:mb-32">
          <div>
            <span className="block text-brand text-sm font-bold uppercase tracking-widest mb-4">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-serif text-neutral-900 leading-tight">
              Visual poetry in <br/>
              <span className="italic text-neutral-400">motion.</span>
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-neutral-900 hover:gap-4 hover:text-brand transition-all duration-300 mt-8 md:mt-0 group">
            <span className="uppercase tracking-widest text-sm font-medium">View All Films</span>
            <div className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-all">
              <ArrowRight size={14} />
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        
        <div className="mt-20 flex justify-center md:hidden">
          <button className="flex items-center gap-2 text-brand border border-brand/20 px-6 py-3 rounded-full hover:bg-brand hover:text-white transition-colors">
            <span className="uppercase tracking-widest text-xs font-medium">View All Films</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Work;