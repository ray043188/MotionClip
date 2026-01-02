import React from 'react';
import { Play } from 'lucide-react';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isVideo = !!project.videoEmbed;

  // Function to extract video ID and return embed URL
  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    // Handle standard watch URLs, shorts, and already embedded URLs
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);

    const id = (match && match[2].length === 11) ? match[2] : null;
    
    if (id) {
      return `https://www.youtube.com/embed/${id}`;
    }
    return url; // Return original if no ID found (fallback)
  };

  const embedUrl = isVideo ? getEmbedUrl(project.videoEmbed!) : '';

  return (
    <div className={`group relative block w-full ${!isVideo ? 'cursor-pointer' : ''} ${index % 2 !== 0 ? 'md:mt-24' : ''}`}>
      {/* Media Container */}
      <div className={`relative w-full ${isVideo ? 'aspect-video' : 'aspect-[4/3]'} overflow-hidden rounded-lg mb-6 shadow-md ${!isVideo ? 'hover:shadow-xl' : ''} transition-all duration-500 bg-neutral-100`}>
        {isVideo ? (
          <iframe 
            src={embedUrl}
            title={project.title}
            className="w-full h-full"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        ) : (
          <>
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500 z-10" />
            <img 
              src={project.image} 
              alt={project.title} 
              className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Hover Overlay Button */}
            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-20 h-20 bg-white/30 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/50">
                <Play fill="white" className="text-white ml-1" size={24} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Text Content */}
      <div className="flex justify-between items-start border-t border-neutral-200 pt-6">
        <div>
          <h3 className="text-2xl md:text-3xl font-serif text-neutral-900 mb-2 group-hover:text-brand transition-colors">
            {project.title}
          </h3>
          <p className="text-neutral-500 text-sm uppercase tracking-wider">
            {project.category} — {project.year}
          </p>
        </div>
        {!isVideo && (
          <div className="hidden md:block">
             <span className="inline-block px-4 py-1 rounded-full border border-neutral-300 text-xs text-neutral-500 group-hover:border-brand group-hover:text-brand transition-colors">
               Watch Film
             </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;