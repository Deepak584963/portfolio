import React from 'react';
import crm from '../assets/crm.png';
import movieFinder from '../assets/movie-finder.png';
import weather from '../assets/weather.png';

const Projects = () => {
  const projects = [
    {
      title: 'CRM Dashboard',
      subtitle: 'Customer Relationship Management',
      description: 'Full-featured CRM with role-based access control, ticket management system, and admin dashboard featuring data visualization for business insights.',
      tech: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'REST API'],
      highlights: ['Protected Routes', 'Admin Dashboard', 'Data Viz'],
      icon: '📊',
      liveLink: 'https://cheerful-kitsune-d116f5.netlify.app/',
      codeLink: 'https://github.com/Deepak584963',
      image: crm,
    },
    {
      title: 'Movie Finder',
      subtitle: 'Netflix-Inspired Streaming UI',
      description: 'Feature-rich movie discovery platform with TMDB API integration, AI-powered search using OpenAI, and secure Firebase authentication.',
      tech: ['Next.js', 'Redux Toolkit', 'TMDB API', 'Firebase'],
      highlights: ['OpenAI Search', 'Firebase Auth', 'SSR'],
      icon: '🎬',
      liveLink: 'https://netflix1-b47ee.web.app',
      codeLink: 'https://github.com/Deepak584963',
      image: movieFinder,
    },
    {
      title: 'Weather Forecast',
      subtitle: 'Real-time Weather Tracking',
      description: 'Dynamic weather application with location-based forecasts, built with TypeScript for type safety and RTK Query for efficient data fetching.',
      tech: ['React.js', 'TypeScript', 'RTK Query', 'Weather API'],
      highlights: ['TypeScript', 'Real-time Data', 'Geolocation'],
      icon: '🌤️',
      liveLink: 'https://66e0186bf4514f538e78380c--stirring-starship-37e839.netlify.app',
      codeLink: 'https://github.com/Deepak584963',
      image: weather,
    },
  ];

  return (
    <section id="projects" className="relative py-32 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.08]"></div>
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gray-200 to-transparent"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, #f0f0f0 1px, transparent 1px), linear-gradient(to bottom, #f0f0f0 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white text-xs font-semibold tracking-[0.2em] text-gray-500 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-gray-900"></span>
            FEATURED PROJECTS
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight mb-4">
            Things I've <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-900 to-gray-500">built</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C50 4 150 4 198 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-gray-300"/>
              </svg>
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed">
            Real-world applications showcasing my frontend skills — from API integrations to responsive design systems.
          </p>
        </div>

        {/* Projects Grid - Bento Style */}
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group relative bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-2xl hover:border-gray-300 transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-0">
                {/* Image - Takes 3 columns */}
                <div className={`relative h-72 lg:h-[400px] lg:col-span-3 overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="absolute inset-0 bg-gray-100"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  
                  {/* Overlay gradient */}
                  <div className={`absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent lg:bg-linear-to-${index % 2 === 1 ? 'l' : 'r'} lg:from-transparent lg:via-transparent lg:to-white`}></div>
                  
                  {/* Project number badge */}
                  <div className="absolute top-6 left-6">
                    <div className="flex items-center gap-3">
                      <span className="w-14 h-14 rounded-2xl bg-white text-gray-900 flex items-center justify-center font-black text-xl shadow-xl">
                        0{index + 1}
                      </span>
                      <span className="px-3 py-1.5 rounded-full bg-white/90 text-xs font-semibold text-gray-700 shadow-lg">
                        {project.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Quick actions on image */}
                  <div className="absolute bottom-6 left-6 lg:hidden flex gap-3">
                    <a 
                      href={project.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="px-4 py-2 bg-white text-gray-900 rounded-full font-semibold text-sm shadow-lg flex items-center gap-2"
                    >
                      <span>View Live</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Content - Takes 2 columns */}
                <div className={`lg:col-span-2 p-8 lg:p-10 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="space-y-6">
                    {/* Icon & Title */}
                    <div className="flex items-start gap-4">
                      <span className="w-14 h-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-2xl shadow-lg shadow-gray-900/20 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                        {project.icon}
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400 mb-1">{project.subtitle}</p>
                        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed text-base">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((highlight, i) => (
                        <span 
                          key={i} 
                          className="px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-semibold flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                          {highlight}
                        </span>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="pt-2">
                      <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">Tech Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span 
                            key={i} 
                            className="px-3 py-1.5 rounded-lg bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all cursor-default"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 pt-4">
                      <a 
                        href={project.liveLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="group/btn flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-black transition-all shadow-lg shadow-gray-900/20"
                      >
                        <span>Live Demo</span>
                        <svg className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                        </svg>
                      </a>
                      <a 
                        href={project.codeLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-900 hover:text-white transition-all"
                        title="View Code"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-20 animate-fade-in-up delay-500">
          <div className="inline-flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="h-px w-16 bg-linear-to-r from-transparent to-gray-300"></div>
              <span className="text-sm text-gray-500 font-medium">More projects on GitHub</span>
              <div className="h-px w-16 bg-linear-to-l from-transparent to-gray-300"></div>
            </div>
            <a 
              href="https://github.com/Deepak584963" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold hover:bg-black transition-all shadow-xl shadow-gray-900/20"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>View All Projects</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
