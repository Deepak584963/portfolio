import React, { useState, useEffect, useRef } from 'react';

// Skill Icons as simple components
const SkillIcon = ({ name }) => {
  const icons = {
    react: '⚛️',
    nextjs: '▲',
    typescript: 'TS',
    javascript: 'JS',
    tailwind: '🎨',
    redux: '🔄',
    git: '📦',
    figma: '🎯',
    html: '</>',
    css: '🎨',
    express: '⚡',
    api: '🔌',
  };
  return <span className="text-lg font-bold">{icons[name] || '💻'}</span>;
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', label: 'All', count: 12 },
    { id: 'frontend', label: 'Frontend', count: 8 },
    { id: 'backend', label: 'Backend', count: 2 },
    { id: 'tools', label: 'Tools', count: 2 },
  ];

  const skills = [
    { name: 'React.js', icon: 'react', level: 95, category: 'frontend' },
    { name: 'Next.js', icon: 'nextjs', level: 90, category: 'frontend' },
    { name: 'TypeScript', icon: 'typescript', level: 85, category: 'frontend' },
    { name: 'JavaScript', icon: 'javascript', level: 95, category: 'frontend' },
    { name: 'Tailwind CSS', icon: 'tailwind', level: 95, category: 'frontend' },
    { name: 'Redux', icon: 'redux', level: 90, category: 'frontend' },
    { name: 'HTML5', icon: 'html', level: 95, category: 'frontend' },
    { name: 'CSS3', icon: 'css', level: 95, category: 'frontend' },
    { name: 'Express.js', icon: 'express', level: 70, category: 'backend' },
    { name: 'REST APIs', icon: 'api', level: 80, category: 'backend' },
    { name: 'Git', icon: 'git', level: 90, category: 'tools' },
    { name: 'Figma', icon: 'figma', level: 80, category: 'tools' },
  ];

  const filteredSkills = activeCategory === 'all' 
    ? skills 
    : skills.filter(s => s.category === activeCategory);

  return (
    <section ref={sectionRef} id="skills" className="relative py-24 bg-gray-50 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gray-300 to-transparent"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 relative z-10">
        {/* Header */}
        <div className={`text-center mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white text-xs font-semibold tracking-[0.2em] text-gray-500 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            TECH STACK
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">
            Skills & <span className="text-green-500">Expertise</span>
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Technologies I use to bring ideas to life
          </p>
        </div>

        {/* Category Filter */}
        <div className={`flex justify-center mb-10 ${isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
          <div className="inline-flex gap-2 p-1.5 bg-white rounded-xl border border-gray-200 shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeCategory === cat.id
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {cat.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-md ${
                  activeCategory === cat.id ? 'bg-white/20' : 'bg-gray-100'
                }`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid - Compact */}
        <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-16 ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative bg-white rounded-xl border border-gray-200 p-4 hover:border-green-300 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <SkillIcon name={skill.icon} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-sm truncate">{skill.name}</h3>
                  <p className="text-xs text-gray-400 capitalize">{skill.category}</p>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gray-300 group-hover:bg-green-500 transition-all duration-500 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-xs text-gray-400">Proficiency</span>
                <span className="text-xs font-semibold text-gray-600 group-hover:text-green-600 transition-colors">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* What I Do - Compact Cards */}
        <div className={`${isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-black text-gray-900">
              What I <span className="text-green-500">Do</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: '🎨', title: 'UI Development', desc: 'Pixel-perfect, responsive interfaces' },
              { icon: '⚡', title: 'Performance', desc: 'Fast, optimized applications' },
              { icon: '🧩', title: 'Components', desc: 'Reusable, scalable architecture' },
              { icon: '🔗', title: 'Integration', desc: 'Seamless API connections' },
            ].map((item, i) => (
              <div 
                key={i}
                className="group p-5 bg-white rounded-xl border border-gray-200 hover:border-green-300 hover:shadow-lg hover:shadow-green-500/10 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl mx-auto mb-3 group-hover:bg-green-500 group-hover:scale-110 transition-all">
                  {item.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-green-600 transition-all hover:scale-105"
          >
            <span>See My Work</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;
