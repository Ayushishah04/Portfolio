import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Projects({ darkMode, onOpenDemo }) {
  const { placeholderProject } = portfolioData;

  return (
    <section id="project" className={`py-20 border-t ${
      darkMode ? 'border-slate-800/80 bg-slate-900/40' : 'border-slate-200/80 bg-slate-50/50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40">
            Featured Project
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Software Engineering Project Showcase
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            A demonstration of frontend architectural principles, clean state management, and modern component design built in React.
          </p>
        </div>

        {/* Featured Placeholder Project Card */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className={`rounded-3xl border overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-cyan-500/10 ${
            darkMode ? 'bg-slate-900/90 border-slate-700/80' : 'bg-white border-slate-200'
          }`}>
            
            {/* Top Badge & Header */}
            <div className={`p-6 sm:p-8 border-b ${
              darkMode ? 'bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border-slate-800' : 'bg-gradient-to-r from-cyan-50/70 via-white to-indigo-50/70 border-slate-100'
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    {placeholderProject.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {placeholderProject.type}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                    100% Frontend React
                  </span>
                </div>
              </div>

              <h3 className={`mt-4 text-2xl sm:text-3xl font-black tracking-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {placeholderProject.title}
              </h3>
              
              <p className={`mt-2 text-sm sm:text-base leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {placeholderProject.tagline}
              </p>

              {/* Tech Stack Chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {placeholderProject.techStack.map((tech, idx) => (
                  <span 
                    key={idx}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-medium border ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-700 text-cyan-300' 
                        : 'bg-slate-100 border-slate-200 text-indigo-700'
                    }`}
                  >
                    #{tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Details Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Key Features */}
              <div>
                <h4 className={`text-sm font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2 mb-4`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Core Application Features
                </h4>
                <ul className="space-y-3">
                  {placeholderProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                        ✓
                      </div>
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Engineering Highlights */}
              <div>
                <h4 className={`text-sm font-mono font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-2 mb-4`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Fresher Engineering Highlights
                </h4>
                <ul className="space-y-3">
                  {placeholderProject.highlights.map((high, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <div className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                        ★
                      </div>
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                        {high}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Interactive Launch Footer */}
            <div className={`p-6 sm:p-8 border-t flex flex-wrap items-center justify-between gap-4 ${
              darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-100'
            }`}>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                  Ready to test: interactive live sandbox available
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={onOpenDemo}
                  className="px-5 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/20 active:scale-95 transition-all text-xs sm:text-sm flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Launch Interactive Demo
                </button>

                <a
                  href={placeholderProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-4 py-2.5 rounded-xl font-semibold border text-xs sm:text-sm transition-all ${
                    darkMode 
                      ? 'border-slate-700 bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700' 
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  GitHub Repository &rarr;
                </a>
              </div>
            </div>

          </div>

          {/* Dotted Placeholder Card for Next Projects */}
          <div className={`mt-8 p-8 rounded-3xl border-2 border-dashed text-center transition-all ${
            darkMode ? 'border-slate-800 bg-slate-900/30 text-slate-400 hover:border-slate-700' : 'border-slate-300 bg-white text-slate-500 hover:border-slate-400'
          }`}>
            <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center bg-slate-800/40 text-cyan-400 text-xl font-bold mb-3 border border-slate-700/50">
              +
            </div>
            <h4 className={`text-base font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              More Projects In Development
            </h4>
            <p className="mt-1 text-xs sm:text-sm max-w-md mx-auto">
              Currently actively building new full-stack and algorithmic applications. You can drop in additional projects anytime!
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
