import React from 'react';

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      school: 'Amity University, Noida',
      year: '01/2025 - Present',
      description: 'Pursuing Master\'s degree in Computer Applications with a focus on advanced software development and architecture.',
      icon: '🎓'
    },
    {
      degree: 'React Certification',
      school: 'ALGO-CAMP',
      year: '7 Months',
      description: 'Intensive Advanced Frontend Development program specializing in React.js ecosystem, Redux state management, and performance optimization.',
      icon: '📜'
    }
  ];

  return (
    <section id="education" className="py-24 bg-white relative overflow-hidden">
       {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gray-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gray-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
           <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gray-100 text-gray-800 text-sm font-bold rounded-full shadow-sm border border-gray-200">
              📚 Academic Journey
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6 tracking-tight">Education & Certifications</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My academic foundation and professional certifications that have shaped my technical expertise.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative space-y-12">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-gray-200 via-gray-300 to-gray-200 transform -translate-x-1/2 hidden md:block"></div>
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 md:hidden"></div>

            {education.map((edu, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-white border-4 border-gray-900 rounded-full transform -translate-x-1/2 z-10 shadow-lg flex items-center justify-center">
                    <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                  <div className="group bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden">
                    <div className={`absolute top-0 ${index % 2 === 0 ? 'md:right-0 md:rounded-bl-2xl' : 'md:left-0 md:rounded-br-2xl'} right-0 w-20 h-20 bg-gray-50 rounded-bl-2xl -mr-10 -mt-10 z-0 transition-transform group-hover:scale-150 duration-500`}></div>
                    
                    <div className="relative z-10">
                        <div className={`text-4xl mb-4 ${index % 2 === 0 ? 'md:ml-auto' : ''} w-12 h-12 flex items-center justify-center bg-gray-50 rounded-xl`}>
                            {edu.icon}
                        </div>
                        <span className="inline-block px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded-full mb-3">
                            {edu.year}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{edu.degree}</h3>
                        <div className="text-gray-500 font-semibold mb-4">{edu.school}</div>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {edu.description}
                        </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
