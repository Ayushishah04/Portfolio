import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ darkMode, onOpenResume, onOpenDemo }) {
  const { personal } = portfolioData;

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background ambient glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-gradient-to-tr from-cyan-500/15 via-indigo-500/15 to-purple-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Badges */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6 transition-all duration-300 border shadow-sm backdrop-blur-sm animate-pulse-slow bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{personal.statusBadge}</span>
            </div>

            {/* Main Greeting & Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              <span className="block text-sm sm:text-base font-mono font-medium text-cyan-400 uppercase tracking-widest mb-2">
                Hello, I am
              </span>
              <span className={`block font-black ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {personal.name}
              </span>
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent block mt-1">
                {personal.role}
              </span>
            </h1>

            {/* Subtitle / College */}
            <p className="mt-3 text-sm sm:text-base font-mono text-cyan-500 font-medium">
              {personal.subtitle}
            </p>

            {/* Bio paragraph */}
            <p className={`mt-4 text-base sm:text-lg max-w-2xl leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-600'
            }`}>
              {personal.aboutShort}
            </p>

            {/* Quick Contact & Location Pills */}
            <div className="mt-5 flex flex-wrap gap-2.5 justify-center lg:justify-start text-xs sm:text-sm">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border ${
                darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>
                <svg className="w-4 h-4 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {personal.location}
              </span>

              <a 
                href={`mailto:${personal.email}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border hover:border-cyan-500 transition-colors ${
                  darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                }`}
              >
                <svg className="w-4 h-4 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {personal.email}
              </a>

              <a 
                href={`tel:${personal.phone}`}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border hover:border-cyan-500 transition-colors ${
                  darkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                }`}
              >
                <svg className="w-4 h-4 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {personal.phone}
              </a>
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#project"
                className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/25 active:scale-95 transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
                Explore Project
              </a>

              <button
                onClick={onOpenResume}
                className={`px-6 py-3 rounded-xl font-semibold border text-sm sm:text-base flex items-center gap-2 active:scale-95 transition-all ${
                  darkMode 
                    ? 'border-slate-700 bg-slate-800/70 text-slate-200 hover:bg-slate-700 hover:text-white' 
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 shadow-sm'
                }`}
              >
                <svg className="w-4 h-4 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                View Full Resume
              </button>

              <a
                href="#contact"
                className={`px-5 py-3 rounded-xl font-medium text-sm sm:text-base hover:underline transition-all ${
                  darkMode ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-600 hover:text-indigo-600'
                }`}
              >
                Let's Connect &rarr;
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl border transition-all ${
                  darkMode 
                    ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-600 hover:scale-105' 
                    : 'border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300 shadow-sm hover:scale-105'
                }`}
                title="GitHub Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className={`p-2.5 rounded-xl border transition-all ${
                  darkMode 
                    ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:border-slate-600 hover:scale-105' 
                    : 'border-slate-200 bg-white text-slate-700 hover:text-slate-900 hover:border-slate-300 shadow-sm hover:scale-105'
                }`}
                title="LinkedIn Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              <span className={`text-xs font-mono ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Faridabad, HR • Open to Relocate / Remote
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Code Terminal Card */}
          <div className="lg:col-span-5">
            <div className={`rounded-2xl border shadow-2xl overflow-hidden backdrop-blur-xl transition-all duration-300 hover:shadow-cyan-500/10 ${
              darkMode ? 'bg-slate-900/80 border-slate-700/80' : 'bg-slate-900 text-white border-slate-800'
            }`}>
              
              {/* Terminal Window Header */}
              <div className="px-4 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs font-mono text-slate-400">developer-profile.ts</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                  TypeScript / React
                </span>
              </div>

              {/* Terminal Code Content */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-slate-300">
                <p className="text-slate-500">// Welcome! Meet Ayushi Shah</p>
                <p>
                  <span className="text-purple-400">const</span> <span className="text-cyan-300">fresherDeveloper</span> = &#123;
                </p>
                <div className="pl-4 space-y-1 my-1">
                  <p>
                    <span className="text-slate-400">name:</span> <span className="text-emerald-300">"Ayushi Shah"</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">education:</span> <span className="text-emerald-300">"BCA Graduate"</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">university:</span> <span className="text-emerald-300">"J.C. Bose UST (YMCA)"</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">cgpa:</span> <span className="text-amber-300">8.02</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">dsaProblemsSolved:</span> <span className="text-amber-300">200+</span>,
                  </p>
                  <p>
                    <span className="text-slate-400">coreTech:</span> [
                    <span className="text-cyan-300">"Java"</span>,{' '}
                    <span className="text-cyan-300">"React"</span>,{' '}
                    <span className="text-cyan-300">"C++"</span>,{' '}
                    <span className="text-cyan-300">"Python"</span>
                    ],
                  </p>
                  <p>
                    <span className="text-slate-400">mindset:</span> [
                    <span className="text-emerald-300">"High-Curiosity"</span>,{' '}
                    <span className="text-emerald-300">"Fast-Learner"</span>,{' '}
                    <span className="text-emerald-300">"Clean-Architecture"</span>
                    ],
                  </p>
                  <p>
                    <span className="text-slate-400">immediateAvailability:</span> <span className="text-cyan-400">true</span>
                  </p>
                </div>
                <p>&#125;;</p>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Status: Ready for interview
                  </span>
                  <button 
                    onClick={onOpenDemo}
                    className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1"
                  >
                    Run Demo App &rarr;
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Stats Row */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {personal.stats.map((stat, idx) => (
            <div 
              key={idx}
              className={`p-5 rounded-2xl border text-center transition-all duration-200 hover:-translate-y-1 ${
                darkMode 
                  ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/40 shadow-lg shadow-black/20' 
                  : 'bg-white border-slate-200 hover:border-indigo-400 shadow-md shadow-slate-100'
              }`}
            >
              <div className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-mono">
                {stat.value}
              </div>
              <div className={`text-xs sm:text-sm font-semibold mt-1 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                {stat.label}
              </div>
              <div className={`text-[11px] mt-0.5 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
