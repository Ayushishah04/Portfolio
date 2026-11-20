import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function About({ darkMode }) {
  const { personal } = portfolioData;

  const highlights = [
    {
      title: "Data Structures & Algorithms",
      desc: "Solved 200+ problems on LeetCode with strong intuition for time and space complexity, recursion, trees, and dynamic programming.",
      badge: "200+ LeetCode",
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Modern Frontend Engineering",
      desc: "Skilled in creating responsive, accessible user interfaces with React.js, modern JavaScript (ES6+), and clean CSS architectures.",
      badge: "React & Modern UI",
      icon: (
        <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Core CS Principles",
      desc: "Thorough grounding in Object-Oriented Programming (OOP), Operating Systems (OS), DBMS & SQL, and Computer Networks.",
      badge: "YMCA UST '26",
      icon: (
        <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      title: "Leadership & Collaboration",
      desc: "Former House Captain & Discipline Captain leading a team of 100+ students and coordinating inter-house academic and cultural events.",
      badge: "100+ Team Lead",
      icon: (
        <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    }
  ];

  return (
    <section id="about" className={`py-20 border-t ${
      darkMode ? 'border-slate-800/80 bg-slate-900/30' : 'border-slate-200/80 bg-slate-50/50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40">
            About Me
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Fresher Software Developer with High Potential & Passion
          </h2>
          <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            I completed my BCA at <strong className="text-cyan-400 font-semibold">J.C. Bose University of Science and Technology, YMCA</strong> (Faridabad). 
            While stepping out as a fresher developer, I bring disciplined problem-solving, clean coding habits, and a strong eagerness to ramp up and contribute to real-world engineering teams.
          </p>
        </div>

        {/* 4 Pillar Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <div 
              key={idx}
              className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
                darkMode 
                  ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50' 
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl border flex-shrink-0 ${
                  darkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-slate-100 border-slate-200'
                }`}>
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {item.title}
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold">
                      {item.badge}
                    </span>
                  </div>
                  <p className={`mt-2 text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
