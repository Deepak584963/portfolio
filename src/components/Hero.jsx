import React, { useEffect, useState } from 'react';
import profileIcon from '../assets/profile.png';

const Hero = () => {
    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
        setIsVisible(true);
    }, []);

    const expertise = [
        { label: 'React', level: 95 },
        { label: 'Next.js', level: 90 },
        { label: 'TypeScript', level: 85 },
        { label: 'Tailwind', level: 95 },
    ];

    const metrics = [
        { value: '10+', label: 'Projects Shipped', suffix: '' },
        { value: '100', label: 'Commitment', suffix: '%' },
        { value: '24', label: 'Hour Response', suffix: 'h' },
    ];

    return (
        <section
            id="home"
            className="relative min-h-screen bg-white text-gray-900 overflow-hidden flex items-center"
        >
            {/* Premium Background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Subtle grid */}
                <div className="absolute inset-0" style={{
                    backgroundImage: `
                        linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px'
                }}></div>
                
                {/* Gradient orbs */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-gray-100 to-transparent opacity-60 -translate-y-1/2 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-gray-50 to-transparent opacity-40 translate-y-1/3 -translate-x-1/4"></div>
                
                {/* Decorative elements */}
                <div className="absolute top-32 left-20 w-2 h-2 rounded-full bg-gray-900 opacity-20"></div>
                <div className="absolute top-48 left-32 w-1 h-1 rounded-full bg-gray-900 opacity-30"></div>
                <div className="absolute bottom-40 right-40 w-3 h-3 rounded-full bg-gray-200"></div>
                <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-gray-300"></div>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    
                    {/* Left Content - 7 columns */}
                    <div className="lg:col-span-7 space-y-10">
                        
                        {/* Status Badge */}
                        <div className={`inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gray-900 text-white text-sm font-medium shadow-lg shadow-gray-900/20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                            </span>
                            <span>Available for Opportunities</span>
                            <span className="w-px h-4 bg-gray-700"></span>
                            <span className="text-gray-400">Full-time · Remote</span>
                        </div>

                        {/* Main Headline */}
                        <div className={`space-y-6 ${isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.95]">
                                <span className="block">I craft</span>
                                <span className="block mt-2">
                                    <span className="relative inline-block">
                                        <span className="text-gradient-animate">digital</span>
                                        <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                                            <path d="M2 6C50 2 150 2 198 6" stroke="url(#underline-gradient)" strokeWidth="3" strokeLinecap="round"/>
                                            <defs>
                                                <linearGradient id="underline-gradient" x1="0" y1="0" x2="200" y2="0">
                                                    <stop offset="0%" stopColor="#171717"/>
                                                    <stop offset="100%" stopColor="#737373"/>
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </span>
                                </span>
                                <span className="block mt-2 text-gray-400">experiences</span>
                            </h1>
                        </div>

                        {/* Description */}
                        <p className={`text-xl sm:text-2xl text-gray-600 leading-relaxed max-w-xl ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
                            Frontend developer specializing in{' '}
                            <span className="font-semibold text-gray-900">React</span>,{' '}
                            <span className="font-semibold text-gray-900">Next.js</span>, and{' '}
                            <span className="font-semibold text-gray-900">TypeScript</span>.
                            Building interfaces that are fast, accessible, and delightful.
                        </p>

                        {/* CTA Buttons */}
                        <div className={`flex flex-wrap gap-4 ${isVisible ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
                            <a
                                href="#projects"
                                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full font-semibold text-lg overflow-hidden shadow-xl shadow-gray-900/20 hover:shadow-2xl hover:shadow-gray-900/30 transition-all duration-300"
                            >
                                <span className="absolute inset-0 bg-linear-to-r from-gray-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                                <span className="relative">View Projects</span>
                                <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                </svg>
                            </a>
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-full font-semibold text-lg hover:border-gray-900 transition-all duration-300"
                            >
                                <span>Let's Talk</span>
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                                    </svg>
                                </div>
                            </a>
                        </div>

                        {/* Expertise Bars */}
                        <div className={`pt-8 ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
                            <p className="text-xs uppercase tracking-[0.3em] text-gray-400 font-semibold mb-6">Core Expertise</p>
                            <div className="grid grid-cols-2 gap-4">
                                {expertise.map((skill, index) => (
                                    <div key={skill.label} className="group">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-sm font-semibold text-gray-900">{skill.label}</span>
                                            <span className="text-sm text-gray-400 group-hover:text-gray-900 transition-colors">{skill.level}%</span>
                                        </div>
                                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-gray-900 rounded-full transition-all duration-1000 ease-out"
                                                style={{ 
                                                    width: isVisible ? `${skill.level}%` : '0%',
                                                    transitionDelay: `${600 + index * 100}ms`
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Profile Card - 5 columns */}
                    <div className={`lg:col-span-5 ${isVisible ? 'animate-slide-in-right delay-300' : 'opacity-0'}`}>
                        <div className="relative">
                            {/* Floating decorative elements */}
                            <div className="absolute -top-6 -left-6 w-24 h-24 border border-gray-200 rounded-3xl rotate-12 opacity-50"></div>
                            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gray-100 rounded-full opacity-30"></div>
                            
                            {/* Main Card */}
                            <div className="relative bg-white rounded-4xl border border-gray-200 shadow-premium-lg p-8 overflow-hidden">
                                {/* Card gradient accent */}
                                <div className="absolute top-0 right-0 w-48 h-48 bg-linear-to-bl from-gray-50 to-transparent"></div>
                                
                                <div className="relative space-y-8">
                                    {/* Profile Header */}
                                    <div className="flex items-start gap-5">
                                        <div className="relative">
                                            <div className="w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-gray-100">
                                                <img
                                                    src={profileIcon}
                                                    alt="Deepak Tetarwal"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-lg border-2 border-white flex items-center justify-center">
                                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                                                </svg>
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-black text-gray-900">Deepak Tetarwal</h3>
                                            <p className="text-gray-500 font-medium">Frontend Developer</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                </svg>
                                                <span className="text-sm text-gray-500">Jaipur, India</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Metrics */}
                                    <div className="grid grid-cols-3 gap-4">
                                        {metrics.map((metric, index) => (
                                            <div key={metric.label} className="text-center p-4 rounded-2xl bg-gray-50 group hover:bg-gray-900 transition-colors duration-300">
                                                <p className="text-2xl font-black text-gray-900 group-hover:text-white transition-colors">
                                                    {metric.value}
                                                    <span className="text-sm font-medium text-gray-400 group-hover:text-gray-400">{metric.suffix}</span>
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1 group-hover:text-gray-400 transition-colors">{metric.label}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech Stack Pills */}
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-3">Tech Stack</p>
                                        <div className="flex flex-wrap gap-2 animate-stagger">
                                            {['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Redux', 'REST APIs'].map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-900 hover:text-white transition-colors cursor-default"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* CTA */}
                                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                                        <a 
                                            href="#contact" 
                                            className="flex-1 py-3.5 bg-gray-900 text-white text-center rounded-xl font-semibold hover:bg-black transition-colors"
                                        >
                                            Hire Me
                                        </a>
                                        <a 
                                            href="/DeepakTetarwalResume.pdf" 
                                            target="_blank"
                                            className="flex-1 py-3.5 bg-gray-100 text-gray-900 text-center rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                            </svg>
                                            Resume
                                        </a>
                                    </div>

                                    {/* Social Links */}
                                    <div className="flex items-center justify-center gap-3">
                                        <a href="https://github.com/Deepak584963" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                                        </a>
                                        <a href="https://www.linkedin.com/in/deepak-tetarwal22" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                                        </a>
                                        <a href="mailto:dk059511@gmail.com" className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-900 hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 ${isVisible ? 'animate-fade-in-up delay-700' : 'opacity-0'}`}>
                    <a href="#projects" className="group flex flex-col items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors">
                        <span className="text-xs uppercase tracking-[0.2em] font-medium">Scroll to explore</span>
                        <div className="w-6 h-10 rounded-full border-2 border-current p-1.5">
                            <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce"></div>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
