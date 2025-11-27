import React, { useState } from 'react';

// Premium SVG Icons
const icons = {
  react: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M12 13.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/>
      <path d="M12 21.35c-1.2 0-2.56-.25-3.94-.75-1.65-.6-3.32-1.6-4.73-2.87C1.2 15.7.15 13.15.15 12c0-1.15 1.05-3.7 3.18-5.73 1.41-1.27 3.08-2.27 4.73-2.87C9.44 2.9 10.8 2.65 12 2.65s2.56.25 3.94.75c1.65.6 3.32 1.6 4.73 2.87 2.13 2.03 3.18 4.58 3.18 5.73 0 1.15-1.05 3.7-3.18 5.73-1.41 1.27-3.08 2.27-4.73 2.87-1.38.5-2.74.75-3.94.75Z"/>
    </svg>
  ),
  nextjs: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm-1.5 14.5v-9l7.5 9h-2.4l-5.1-6.12v6.12h-1.5Z"/>
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M3 3h18v18H3V3Zm10.71 13.44v1.85c.3.16.66.28 1.06.36.4.09.82.13 1.25.13.42 0 .81-.05 1.18-.14.37-.1.69-.25.95-.46.27-.21.48-.48.63-.8.15-.33.23-.72.23-1.17 0-.33-.05-.62-.14-.87-.1-.25-.24-.48-.43-.68-.19-.2-.42-.38-.7-.54-.28-.16-.6-.32-.97-.47-.27-.11-.5-.22-.7-.32-.2-.1-.36-.21-.49-.32-.13-.11-.22-.23-.29-.36-.06-.13-.1-.27-.1-.44 0-.15.04-.28.1-.4.07-.11.17-.21.29-.29.12-.08.27-.14.44-.18.17-.04.36-.06.56-.06.15 0 .31.01.48.04.17.03.34.07.51.13.17.06.33.13.48.22.16.09.3.19.42.3v-1.73c-.26-.11-.55-.19-.89-.25-.33-.06-.71-.09-1.14-.09-.41 0-.79.05-1.14.15-.35.1-.65.25-.91.46-.26.2-.46.46-.6.77-.15.31-.22.68-.22 1.1 0 .54.15.99.45 1.36.3.37.77.68 1.4.95.27.11.51.22.73.33.22.11.4.22.56.34.15.12.27.24.35.38.08.14.12.3.12.48 0 .14-.03.27-.08.39-.05.12-.14.22-.26.31-.12.09-.27.16-.46.21-.19.05-.42.08-.7.08-.46 0-.89-.08-1.27-.24-.39-.16-.73-.4-1.01-.7ZM14 9.5v1.36h-2.36V17h-1.64v-6.14H7.65V9.5H14Z"/>
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M3 3h18v18H3V3Zm4.73 15.04c.4.85 1.15 1.53 2.54 1.53 1.5 0 2.53-.77 2.53-2.55v-5.5h-1.7v5.42c0 .86-.35 1.08-.91 1.08-.59 0-.84-.39-1.11-.85l-1.35.87Zm5.98-.18c.48.98 1.51 1.71 3.09 1.71 1.63 0 2.8-.84 2.8-2.36 0-1.41-.8-2.04-2.23-2.63l-.42-.18c-.72-.31-1.03-.52-1.03-1.02 0-.41.31-.72.81-.72.48 0 .79.21 1.08.72l1.27-.82c-.55-.97-1.32-1.34-2.35-1.34-1.48 0-2.43.95-2.43 2.19 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.54 1.24 1.12 0 .48-.45.83-1.15.83-.83 0-1.3-.43-1.67-1l-1.46.77Z"/>
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.11 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.48 12 7 12Z"/>
    </svg>
  ),
  redux: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M16.63 16.56c.78-.09 1.37-.75 1.33-1.55-.04-.8-.72-1.42-1.52-1.42h-.05c-.84.03-1.49.72-1.45 1.56.02.4.18.75.42 1.02-.89 1.75-2.25 3.03-4.29 4.1-1.38.72-2.83.99-4.28.8-1.19-.15-2.12-.65-2.75-1.48-.92-1.21-1.01-2.53-.27-3.85.53-1 1.33-1.7 1.89-2.1-.1-.37-.27-.98-.35-1.43-4.03 2.9-3.62 6.82-2.4 8.63.91 1.35 2.76 2.19 4.82 2.19.54 0 1.09-.05 1.63-.16 3.47-.67 6.1-2.71 7.27-6.31Z"/>
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M2.6 10.59 8.38 4.8l1.69 1.7c-.24.85.15 1.78.93 2.23v5.54c-.6.34-1 .99-1 1.73a2 2 0 0 0 2 2 2 2 0 0 0 2-2c0-.74-.4-1.39-1-1.73V9.41l1.95 1.95A2 2 0 0 0 14 13a2 2 0 0 0 2 2 2 2 0 0 0 2-2 2 2 0 0 0-2-2c-.26 0-.5.05-.72.14L13.34 9.2c.38-.54.46-1.25.19-1.87l1.68-1.69 5.78 5.79c.79.78.79 2.05 0 2.84l-7.83 7.84c-.78.78-2.05.78-2.83 0L2.6 13.42c-.79-.78-.79-2.05 0-2.83Z"/>
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M12 12a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0ZM5.5 22a2.5 2.5 0 0 0 2.5-2.5V17H5.5a2.5 2.5 0 0 0 0 5ZM8 12a2.5 2.5 0 0 1-2.5 2.5H3V9.5h2.5A2.5 2.5 0 0 1 8 12Zm0-7V2H5.5a2.5 2.5 0 0 0 0 5H8Zm1 0h2.5a2.5 2.5 0 0 0 0-5H9v5Z"/>
    </svg>
  ),
  html: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M4.136 3.012h15.729l-1.431 16.15-6.451 1.826-6.414-1.826-1.433-16.15zm5.266 7.302-.173-2.028 7.314.002.173-2.018H6.686l.508 6.062h6.166l-.247 2.606-1.12.302-1.132-.3-.071-.81H8.742l.14 1.602 3.112.85 3.103-.85.444-4.418H9.402z"/>
    </svg>
  ),
  css: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M4.192 3.143h15.615l-1.42 16.034-6.404 1.812-6.369-1.813L4.192 3.143zM16.9 6.424l-9.8-.002.158 1.76 7.573.002-.094.96-3.577.96-3.495-.96-.09-.96H5.818l.33 3.68 5.812 1.584.046-.014v-.004l5.556-1.580.38-3.306.392-3.16-.434.04z"/>
    </svg>
  ),
  express: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z"/>
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M14 12l-2 2-2-2 2-2 2 2zm-2-6l2.12 2.12 2.5-2.5L12 1 7.38 5.62l2.5 2.5L12 6zm-6 6l2.12-2.12-2.5-2.5L1 12l4.62 4.62 2.5-2.5L6 12zm12 0l-2.12 2.12 2.5 2.5L23 12l-4.62-4.62-2.5 2.5L18 12zm-6 6l-2.12-2.12-2.5 2.5L12 23l4.62-4.62-2.5-2.5L12 18z"/>
    </svg>
  ),
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'tools', label: 'Tools' },
  ];

  const skills = [
    { name: 'HTML5', icon: 'html', level: 95, category: 'frontend', years: '3+' },
    { name: 'CSS3', icon: 'css', level: 95, category: 'frontend', years: '3+' },
    { name: 'JavaScript', icon: 'javascript', level: 95, category: 'frontend', years: '3+' },
    { name: 'React.js', icon: 'react', level: 95, category: 'frontend', years: '2+' },
    { name: 'Next.js', icon: 'nextjs', level: 90, category: 'frontend', years: '1+' },
    { name: 'TypeScript', icon: 'typescript', level: 85, category: 'frontend', years: '1+' },
    { name: 'Tailwind CSS', icon: 'tailwind', level: 95, category: 'frontend', years: '2+' },
    { name: 'Redux Toolkit', icon: 'redux', level: 90, category: 'frontend', years: '2+' },
    { name: 'Express.js', icon: 'express', level: 70, category: 'backend', years: '<1' },
    { name: 'REST APIs', icon: 'api', level: 80, category: 'backend', years: '1+' },
    { name: 'Git & GitHub', icon: 'git', level: 90, category: 'tools', years: '3+' },
    { name: 'Figma', icon: 'figma', level: 80, category: 'tools', years: '1+' },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(s => s.category === activeCategory);

  const capabilities = [
    {
      number: '01',
      title: 'Pixel-Perfect Implementation',
      description: 'Translating designs into responsive, accessible code with obsessive attention to detail.',
      features: ['Design Systems', 'Responsive Design', 'Cross-browser'],
    },
    {
      number: '02',
      title: 'Performance Optimization',
      description: 'Building fast experiences with lazy loading, code splitting, and modern best practices.',
      features: ['Core Web Vitals', 'Bundle Optimization', 'Caching'],
    },
    {
      number: '03',
      title: 'Clean Architecture',
      description: 'Writing maintainable, scalable code with proper patterns and documentation.',
      features: ['Component Design', 'State Management', 'Testing'],
    },
    {
      number: '04',
      title: 'API Integration',
      description: 'Seamlessly connecting frontends to backends with robust data handling.',
      features: ['REST APIs', 'RTK Query', 'Error Handling'],
    },
  ];

  return (
    <section id="skills" className="relative py-32 bg-gray-50 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gray-300 to-transparent"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #d4d4d4 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">Technical Expertise</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6">
            Skills & Technologies
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Mastering the modern frontend stack to build exceptional user experiences.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-16 animate-fade-in-up delay-100">
          <div className="inline-flex p-1.5 bg-white rounded-2xl border border-gray-200 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gray-900 text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24 animate-fade-in-up delay-200">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative p-6 bg-white rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-500 cursor-default overflow-hidden"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Progress bar background */}
              <div 
                className="absolute bottom-0 left-0 h-1 bg-gray-900 transition-all duration-700 group-hover:h-1.5"
                style={{ width: `${skill.level}%` }}
              ></div>
              
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-700 group-hover:bg-gray-900 group-hover:text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  {icons[skill.icon]}
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-gray-900">{skill.level}%</span>
                  <p className="text-xs text-gray-400">{skill.years} years</p>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-1">{skill.name}</h3>
              <p className="text-sm text-gray-500 capitalize">{skill.category}</p>
            </div>
          ))}
        </div>

        {/* Capabilities Section */}
        <div className="animate-fade-in-up delay-300">
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              What I Bring to the Table
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((cap, index) => (
              <div
                key={cap.number}
                className="group relative p-8 bg-white rounded-3xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                {/* Number */}
                <div className="absolute top-8 right-8 text-7xl font-black text-gray-100 group-hover:text-gray-200 transition-colors select-none">
                  {cap.number}
                </div>
                
                <div className="relative">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{cap.title}</h4>
                  <p className="text-gray-600 mb-6 leading-relaxed">{cap.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {cap.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-lg group-hover:bg-gray-900 group-hover:text-white transition-colors"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20 animate-fade-in-up delay-500">
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full font-semibold text-lg shadow-xl shadow-gray-900/20 hover:shadow-2xl hover:shadow-gray-900/30 transition-all"
          >
            <span>See These Skills in Action</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;
