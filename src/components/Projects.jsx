import React, { useState, useEffect, useRef } from 'react';
import crm from '../assets/crm.png';
import movieFinder from '../assets/movie-finder.png';
import weather from '../assets/weather.png';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: 'CRM Dashboard',
      subtitle: 'Business Management',
      description: 'Full-featured CRM with role-based access, ticket management, and admin dashboard with data visualization.',
      tech: ['React.js', 'Redux', 'Tailwind', 'REST API'],
      icon: '📊',
      liveLink: 'https://cheerful-kitsune-d116f5.netlify.app/',
      codeLink: 'https://github.com/Deepak584963',
      image: crm,
    },
    {
      title: 'Movie Finder',
      subtitle: 'Streaming Platform',
      description: 'Netflix-inspired movie discovery with TMDB API, AI-powered search, and Firebase authentication.',
      tech: ['Next.js', 'Redux', 'TMDB API', 'Firebase'],
      icon: '🎬',
      liveLink: 'https://netflix1-b47ee.web.app',
      codeLink: 'https://github.com/Deepak584963',
      image: movieFinder,
    },
    {
      title: 'Weather App',
      subtitle: 'Real-time Forecast',
      description: 'Dynamic weather app with location-based forecasts, TypeScript, and RTK Query for data fetching.',
      tech: ['React.js', 'TypeScript', 'RTK Query', 'API'],
      icon: '🌤️',
      liveLink: 'https://66e0186bf4514f538e78380c--stirring-starship-37e839.netlify.app',
      codeLink: 'https://github.com/Deepak584963',
      image: weather,
    },
  ];

  return (
    <section ref={sectionRef} id="projects" className="relative py-24 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gray-200 to-transparent"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white text-xs font-semibold tracking-[0.2em] text-gray-500 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            FEATURED WORK
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
            Selected <span className="text-green-500">Projects</span>
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Real-world applications showcasing modern frontend development
          </p>
        </div>

        {/* Projects Grid - Compact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`group relative bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'} ${hoveredProject === index ? 'shadow-xl shadow-green-500/10 border-green-300 -translate-y-2' : 'hover:shadow-lg'}`}
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-gray-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent"></div>
                
                {/* Project Number */}
                <div className="absolute top-4 left-4">
                  <span className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm text-gray-900 flex items-center justify-center font-bold text-sm shadow-lg">
                    0{index + 1}
                  </span>
                </div>

                {/* Icon Badge */}
                <div className="absolute top-4 right-4">
                  <span className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center text-lg shadow-lg group-hover:bg-green-500 transition-colors">
                    {project.icon}
                  </span>
                </div>

                {/* Quick Links Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-white text-gray-900 rounded-lg font-semibold text-xs text-center hover:bg-green-500 hover:text-white transition-colors"
                  >
                    Live Demo
                  </a>
                  <a 
                    href={project.codeLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-10 rounded-lg bg-white/90 flex items-center justify-center text-gray-700 hover:bg-gray-900 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-green-600 mb-1">{project.subtitle}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i}
                      className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-medium group-hover:bg-green-50 group-hover:text-green-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div className={`h-1 bg-gray-100 group-hover:bg-green-500 transition-colors`}></div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
          <a 
            href="https://github.com/Deepak584963" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-green-600 transition-all hover:scale-105"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span>View All on GitHub</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
