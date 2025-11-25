import React from 'react';
import crm from '../assets/crm.png';
import movieFinder from '../assets/movie-finder.png';
import weather from '../assets/weather.png';

const Projects = () => {
  const projects = [
    {
      title: 'CRM App',
      description: 'A comprehensive CRM application featuring role-based routing and a ticket management system. Includes an admin dashboard with data visualization for improved decision-making and customer ticket tracking.',
      tech: ['React.js', 'Redux Toolkit', 'Tailwind CSS'],
      focus: 'React CRM · Protected routes · REST API orchestration',
      liveLink: 'https://cheerful-kitsune-d116f5.netlify.app/',
      codeLink: '#', // Add GitHub link if available
      image: crm,
    },
    {
      title: 'Movie Finder App',
      description: 'Netflix-inspired movie streaming platform using TMDB API. Features OpenAI NLP integration for enhanced search capabilities and Firebase authentication for secure browsing.',
      tech: ['Next.js', 'Redux Toolkit', 'TMDB API', 'Firebase'],
      focus: 'Next.js + TMDB API · OpenAI search · Firebase auth',
      liveLink: 'https://netflix1-b47ee.web.app',
      codeLink: '#', // Add GitHub link if available
      image: movieFinder,
    },
    {
      title: 'Weather Forecast App',
      description: 'Real-time weather tracking system providing dynamic location-based forecasts. Built with TypeScript for type safety and Redux Toolkit for optimized state management.',
      tech: ['React.js', 'TypeScript', 'Redux Toolkit', 'Weather API'],
      focus: 'TypeScript + RTK Query · Weather API streaming data',
      liveLink: 'https://66e0186bf4514f538e78380c--stirring-starship-37e839.netlify.app',
      codeLink: '#', // Add GitHub link if available
      image: weather,
    },
  ];

  return (
    <section id="projects" className="py-24 bg-linear-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-gray-100 rounded-full filter blur-3xl opacity-30 z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-200 rounded-full filter blur-3xl opacity-20 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold uppercase tracking-[0.3em] text-gray-500 mb-4">
            <span className="px-4 py-2 bg-gray-900 text-white rounded-full shadow-lg tracking-[0.2em] text-xs">
              💼 Front-end case studies
            </span>
            <span>React.js</span>
            <span>Next.js</span>
            <span>Tailwind CSS</span>
            <span>API Integration</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6 tracking-tight">Interface engineering in practice</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Each build pairs polished React/Next.js components with real data sources — from REST automation and responsive design systems to AI-driven search.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-200 flex flex-col transform hover:-translate-y-3">
              <div className="relative h-56 bg-gray-100 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {/* Floating badge on hover */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span className="px-3 py-1 bg-white text-gray-900 text-xs font-bold rounded-full shadow-lg">
                    View Project →
                  </span>
                </div>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-dark group-hover:text-gray-700 transition-colors">{project.title}</h3>
                  <div className="flex gap-2">
                    <a 
                      href={project.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300"
                      title="Live Demo"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                    </a>
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-3">{project.focus}</p>
                <p className="text-gray-600 mb-6 text-sm flex-1 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 bg-gray-50 border border-gray-200 text-gray-700 text-xs font-semibold rounded-lg hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 cursor-default">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
