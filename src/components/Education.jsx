import React from 'react';

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'Amity University, Noida',
      period: 'Jan 2025 - Present',
      status: 'In Progress',
      description: 'Pursuing Master\'s degree in Computer Applications with focus on advanced software development, system architecture, and emerging technologies.',
      highlights: ['Software Architecture', 'Advanced Algorithms', 'Cloud Computing'],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z"></path>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
        </svg>
      ),
    },
    {
      degree: 'React Development Certification',
      school: 'ALGO-CAMP',
      period: '7 Months Intensive',
      status: 'Completed',
      description: 'Advanced Frontend Development program specializing in React.js ecosystem, Redux state management, and performance optimization techniques.',
      highlights: ['React.js & Hooks', 'Redux Toolkit', 'Performance Optimization'],
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
        </svg>
      ),
    },
  ];

  const qualities = [
    { label: 'Self-Taught', value: '70%', description: 'Learning from documentation, courses, and building projects' },
    { label: 'Problem Solver', value: '100+', description: 'Coding challenges solved on various platforms' },
    { label: 'Fast Learner', value: '< 2 weeks', description: 'Average time to pick up new frameworks' },
  ];

  return (
    <section id="education" className="relative py-32 bg-gray-50 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gray-300 to-transparent"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
            <div className="w-2 h-2 rounded-full bg-gray-900"></div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-600">Background</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight mb-6">
            Education & Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Combining formal education with intensive hands-on training and continuous self-learning.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative animate-fade-in-up delay-100">
          {/* Timeline line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gray-300 transform lg:-translate-x-1/2 hidden md:block"></div>

          <div className="space-y-8 md:space-y-0">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row md:items-center gap-8 ${
                  index === 0 ? '' : 'md:mt-8'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-gray-900 border-4 border-white shadow-lg transform -translate-x-1/2 hidden md:block z-10"></div>
                
                {/* Card */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-16 lg:pr-24' : 'md:pl-16 lg:pl-24 md:order-1'}`}>
                  <div className={`group relative p-8 md:p-10 rounded-3xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-2xl transition-all duration-500 ${
                    index % 2 === 0 ? '' : 'lg:ml-auto'
                  }`}>
                    {/* Status Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold ${
                        edu.status === 'In Progress' 
                          ? 'bg-gray-900 text-white' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {edu.status === 'In Progress' && (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                          </span>
                        )}
                        {edu.status === 'Completed' && (
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                          </svg>
                        )}
                        {edu.status}
                      </span>
                      <span className="text-sm font-semibold text-gray-500">{edu.period}</span>
                    </div>

                    {/* Content */}
                    <div className="relative">
                      <h3 className="text-2xl font-black text-gray-900 mb-2">{edu.degree}</h3>
                      <p className="text-lg font-semibold text-gray-600 mb-4 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                        </svg>
                        {edu.school}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-6">{edu.description}</p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight, i) => (
                          <span
                            key={i}
                            className="px-3 py-1.5 rounded-lg bg-gray-100 text-sm font-semibold text-gray-700 group-hover:bg-gray-900 group-hover:text-white transition-colors"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="absolute -top-4 -right-4 w-14 h-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all">
                      {edu.icon}
                    </div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className={`hidden lg:block flex-1 ${index % 2 === 0 ? 'order-1' : ''}`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Stats */}
        <div className="mt-24 animate-fade-in-up delay-200">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900">Learning Approach</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {qualities.map((quality, index) => (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-white border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="text-4xl font-black text-gray-900 mb-2 group-hover:scale-110 transition-transform inline-block">
                  {quality.value}
                </div>
                <p className="text-lg font-bold text-gray-900 mb-2">{quality.label}</p>
                <p className="text-sm text-gray-600">{quality.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-fade-in-up delay-300">
          <div className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-gray-900 text-white">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <div className="text-left">
              <p className="text-lg font-bold">Always Learning, Always Growing</p>
              <p className="text-sm text-gray-400">Currently exploring: Next.js 15, Server Components, Edge Computing</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
