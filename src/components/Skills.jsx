import React from 'react';

const Skills = () => {
  const skillGroups = [
    {
      title: 'React & Next.js Delivery',
      subtitle: 'SSR, RSC, and interactive UI systems',
      skills: [
        { name: 'React.js 19 & Hooks', level: 95 },
        { name: 'Next.js App Router / RSC', level: 88 },
        { name: 'Tailwind CSS 4', level: 92 },
        { name: 'JavaScript (ES6+)', level: 90 },
      ],
    },
    {
      title: 'Data & API Workflows',
      subtitle: 'State orchestration, integration & security',
      skills: [
        { name: 'Redux Toolkit / RTK Query', level: 90 },
        { name: 'TypeScript', level: 84 },
        { name: 'REST APIs / React Router', level: 82 },
        { name: 'Firebase / Auth', level: 82 },
      ],
    },
    {
      title: 'Design Systems & QA',
      subtitle: 'Figma handoff, a11y, and component governance',
      skills: [
        { name: 'Figma → React / Tailwind', level: 90 },
        { name: 'Design tokens / theming', level: 85 },
        { name: 'Storybook & Docs', level: 80 },
        { name: 'Accessibility (WCAG)', level: 82 },
      ],
    },
  ];

  const toolBadges = [
    'Next.js App Router',
    'RTK Query',
    'React Router',
    'REST Integration',
    'Figma Tokens',
    'Tailwind CSS 4',
    'Testing Library / Jest',
    'Design QA',
  ];

  const workflowHighlights = [
    {
      icon: '🧩',
      title: 'Component Architecture',
      detail: 'Composable React patterns, reusable Storybook kits, and clean prop contracts.',
    },
    {
      icon: '🔌',
      title: 'API Integration',
      detail: 'RTK Query + SWR patterns, optimistic UI, and caching tuned for REST APIs and React Router flows.',
    },
    {
      icon: '🎨',
      title: 'Figma Accuracy',
      detail: 'Token mapping, responsive grids, and Tailwind utilities that mirror the design file.',
    },
  ];

  const deliverySteps = [
    {
      title: 'Figma → component kit',
      detail: 'Audit layers, extract tokens, and translate UI assets into accessible React primitives.',
    },
    {
      title: 'API wiring & states',
      detail: 'Model contracts, integrate RTK Query layers, and cover loading + error UX across React Router paths.',
    },
    {
      title: 'Next.js launch',
      detail: 'Optimize App Router routes, streaming layouts, and Vercel-ready deployments.',
    },
  ];

  return (
    <section id="skills" className="py-24 bg-linear-to-b from-white via-gray-50 to-white relative overflow-hidden">
      <div className="absolute inset-x-0 -top-20 h-40 bg-linear-to-b from-gray-100 to-transparent opacity-60"></div>
      <div className="absolute inset-y-10 left-10 w-32 h-32 rounded-full bg-gray-200 blur-3xl opacity-40"></div>
      <div className="absolute inset-y-1/2 right-10 w-40 h-40 rounded-full bg-gray-100 blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-gray-900 text-white text-sm font-semibold shadow-lg mb-4">
            🧰 Skillset Overview
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-dark mb-4 tracking-tight">
            Technologies & Craft
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From performant frontends to maintainable application architecture, I bring a hands-on approach to building dependable interfaces at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {skillGroups.map((group, groupIndex) => (
              <div key={group.title} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-500">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{group.title}</h3>
                  <p className="text-gray-500">{group.subtitle}</p>
                </div>
                <div className="space-y-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-800 font-semibold">{skill.name}</span>
                        <span className="text-sm font-semibold text-gray-500">{skill.level}%</span>
                      </div>
                      <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full bg-linear-to-r from-gray-900 via-gray-700 to-gray-500 rounded-full"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-500">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Toolbox & Workflows</h3>
              <div className="flex flex-wrap gap-3">
                {toolBadges.map((tool) => (
                  <span key={tool} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {workflowHighlights.map((highlight, index) => (
              <div key={highlight.title} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center text-2xl mb-4">
                  {highlight.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">{highlight.title}</h4>
                <p className="text-gray-600 leading-relaxed">{highlight.detail}</p>
              </div>
            ))}

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-500">
              <h4 className="text-xl font-bold text-gray-900 mb-1">Delivery playbooks</h4>
              <p className="text-sm text-gray-500 mb-4">Quick snapshot of how I take front-end briefs from idea to shipped UI.</p>
              <div className="space-y-4">
                {deliverySteps.map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <span className="text-sm font-bold text-gray-400 tracking-[0.4em] pt-1">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{step.title}</p>
                      <p className="text-sm text-gray-500 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
