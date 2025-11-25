import React from 'react';
import profileIcon from '../assets/profile.png';

const Hero = () => {
    const highlightPills = [
        'React.js & Next.js UI engineering',
        'API-first dashboards & integrations',
        'Figma → production Tailwind systems',
    ];

    const techStack = ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'RTK Query', 'React Router'];

    const milestones = [
        { label: 'Now', detail: 'Shipping data-heavy SaaS dashboards' },
        { label: '2024', detail: 'CRM platform with custom API layer' },
        { label: '2023', detail: 'Weather intelligence UI + data viz' },
    ];

    const capabilityCards = [
        {
            eyebrow: 'React / Next.js',
            title: 'Production interfaces',
            meta: 'App Router · Server Components · Suspense flows',
            icon: '⚛️',
        },
        {
            eyebrow: 'API integration',
            title: 'Data-rich experiences',
            meta: 'REST · RTK Query · React Router flows',
            icon: '🔌',
        },
        {
            eyebrow: 'Design handoff',
            title: 'Figma to Tailwind',
            meta: 'Token-driven systems, accessibility baked in',
            icon: '📐',
        },
    ];

    const stats = [
        { value: '2+ yrs', label: 'React delivery' },
        { value: '12 launches', label: 'Production-grade builds' },
        { value: '100%', label: 'Responsive coverage' },
    ];

    return (
        <section
            id="home"
            className="relative isolate min-h-screen bg-[#f7f7f7] text-gray-900 overflow-hidden flex items-center"
        >
            {/* Ambient textures */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535551951406-a19828b8a76b?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-30 mix-blend-multiply grayscale"></div>
                <div className="absolute inset-0 bg-white/60 backdrop-blur-3xl"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ffffff,#f1f1f1_45%,#ededed)] opacity-80"></div>
                <div className="absolute inset-x-0 top-0 h-44 bg-linear-to-b from-white via-transparent to-transparent opacity-70"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-multiply"></div>
            </div>

            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 py-24">
                <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-12">
                    {/* Left column */}
                    <div className="flex-1 w-full space-y-10">
                        <div className="space-y-3 animate-fade-in-up">
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-gray-200 bg-white/70 text-xs font-semibold tracking-[0.3em] text-gray-600 shadow-sm">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <span className="text-gray-900">Available Q1 2025</span>
                                <span className="hidden sm:inline text-gray-400">•</span>
                                <span className="text-gray-500">Remote · IST overlap</span>
                            </div>
                            <div className="flex items-center gap-3 uppercase tracking-[0.35em] text-[11px] font-semibold text-gray-500">
                                <span className="h-px w-10 bg-gray-300"></span>
                                Deepak Tetarwal · Portfolio 2025
                            </div>
                        </div>

                        <div className="space-y-6 animate-fade-in-up delay-100">
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gray-500">React · Next.js · Tailwind Specialist</p>
                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-gray-900">
                                I build front-end systems that feel <span className="text-transparent bg-clip-text bg-linear-to-r from-gray-900 to-gray-500">effortless</span>.
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
                                Partnering with product teams to deliver React and Next.js experiences that sync perfectly with REST APIs, React Router flows, and responsive design systems.
                                I obsess over component architecture, data states, and Tailwind-driven design systems that match the original Figma comps pixel-for-pixel.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 animate-fade-in-up delay-200">
                            {highlightPills.map((pill) => (
                                <span
                                    key={pill}
                                    className="px-4 py-2 border border-gray-200 rounded-full text-sm font-medium text-gray-700 bg-white/50 backdrop-blur hover:bg-white hover:border-gray-300 transition-colors cursor-default"
                                >
                                    {pill}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
                            <a
                                href="#projects"
                                className="group px-8 py-4 bg-gray-900 text-white rounded-full font-semibold tracking-wide flex items-center justify-center gap-3 shadow-2xl shadow-gray-900/10 hover:shadow-gray-900/30 hover:-translate-y-0.5 transition-all"
                            >
                                View selected work
                                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14"></path>
                                </svg>
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-4 bg-white text-gray-900 border border-gray-300 rounded-full font-semibold tracking-wide flex items-center justify-center gap-3 hover:border-gray-900 hover:bg-gray-50 transition-colors"
                            >
                                Book a call
                                <span className="text-xs uppercase tracking-[0.3em] text-gray-500">24hr reply</span>
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up delay-500">
                            {stats.map((stat) => (
                                <div key={stat.label} className="p-4 rounded-2xl border border-gray-200 bg-white/60 backdrop-blur text-left shadow-sm hover:bg-white/80 transition-colors">
                                    <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                                    <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 animate-fade-in-up delay-500">
                            {capabilityCards.map((card) => (
                                <div key={card.eyebrow} className="p-5 rounded-3xl border border-gray-200 bg-white/60 backdrop-blur text-left shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow">
                                    <span className="w-12 h-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-xl shadow-lg shadow-gray-900/20">{card.icon}</span>
                                    <div>
                                        <p className="uppercase text-[11px] tracking-[0.4em] text-gray-400">{card.eyebrow}</p>
                                        <p className="text-xl font-semibold text-gray-900">{card.title}</p>
                                        <p className="text-sm text-gray-500">{card.meta}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right column */}
                    <div className="flex-1 w-full animate-fade-in-up delay-300">
                        <div className="relative rounded-4xl border border-gray-200 bg-white/80 backdrop-blur-xl shadow-2xl shadow-gray-200/50 p-8 overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
                            <div className="absolute inset-0 bg-linear-to-br from-white via-transparent to-gray-100 opacity-70"></div>
                            <div className="relative flex flex-col gap-8">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm uppercase tracking-[0.6em] text-gray-400">Profile</p>
                                        <h3 className="text-3xl font-bold">Deepak Tetarwal</h3>
                                        <p className="text-gray-500">Front-end engineer · India</p>
                                    </div>
                                    <span className="px-4 py-2 rounded-full border border-gray-200 text-xs uppercase tracking-[0.3em] text-gray-500">
                                        Active
                                    </span>
                                </div>

                                <div className="relative">
                                    <div className="absolute -inset-3 bg-linear-to-r from-gray-200 via-white to-gray-200 rounded-4xl blur-xl opacity-70"></div>
                                    <div className="relative flex items-center gap-6 p-4 rounded-3xl border border-gray-200 bg-white">
                                        <div className="relative w-28 h-28 shrink-0">
                                            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-gray-900 via-gray-600 to-gray-400 opacity-15 blur-lg"></div>
                                            <div className="relative w-full h-full rounded-full p-1 bg-white border border-gray-100">
                                                <img
                                                    src={profileIcon}
                                                    alt="Deepak Tetarwal"
                                                    className="w-full h-full object-cover rounded-full"
                                                />
                                            </div>
                                            <span className="absolute -right-1 -bottom-1 px-3 py-1 rounded-full bg-gray-900 text-white text-xs uppercase tracking-[0.4em]">
                                                👋
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-[0.6em] text-gray-400 mb-2">Expertise</p>
                                            <p className="text-lg font-semibold text-gray-900">Responsive interfaces & clean component architectures.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="rounded-3xl border border-gray-200 p-5 bg-gray-50/60">
                                    <p className="text-sm text-gray-500 leading-relaxed">
                                        “Deepak dropped in with a crisp React component kit and tied it into our APIs without disturbing the rest of the stack.”
                                    </p>
                                    <p className="mt-3 text-xs uppercase tracking-[0.4em] text-gray-400">Product Lead · SaaS CRM</p>
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-3">Core stack</p>
                                    <div className="flex flex-wrap gap-2">
                                        {techStack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200 text-sm font-medium text-gray-700"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-4">Recent path</p>
                                    <div className="relative pl-6">
                                        <span className="absolute left-0 top-0 bottom-0 w-px bg-gray-200"></span>
                                        <div className="space-y-4">
                                            {milestones.map((item) => (
                                                <div key={item.label} className="flex items-start gap-4">
                                                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-white text-xs font-semibold">
                                                        {item.label}
                                                    </span>
                                                    <p className="text-base text-gray-700">{item.detail}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Response time</p>
                                        <p className="text-lg font-semibold">Under 24 hours</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs uppercase tracking-[0.4em] text-gray-400">Timezone</p>
                                        <p className="text-lg font-semibold">IST (GMT+5:30)</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
