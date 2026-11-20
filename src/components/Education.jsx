import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Education({ darkMode }) {
  const { education } = portfolioData;

  return (
    <section id="education" className={`py-20 border-t ${
      darkMode ? 'border-slate-800/80 bg-slate-900/30' : 'border-slate-200/80 bg-slate-50/50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40">
            Academic Background
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Education & Academic Details
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Strong academic credentials in Computer Science & Engineering with continuous academic consistency.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="mt-14 max-w-4xl mx-auto relative">
          
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-500" />

          <div className="space-y-8">
            {education.map((item, idx) => (
              <div key={idx} className="relative pl-12 sm:pl-20">
                
                {/* Timeline Dot */}
                <div className="absolute left-2.5 sm:left-6.5 top-5 w-3.5 h-3.5 rounded-full bg-cyan-400 border-4 border-slate-900 -translate-x-1/2 shadow-lg shadow-cyan-400/50" />

                {/* Card */}
                <div className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 hover:shadow-lg ${
                  darkMode ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800/40">
                    <div>
                      <span className="text-xs font-mono text-cyan-400 font-bold block mb-1">
                        {item.period} • {item.location}
                      </span>
                      <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {item.degree}
                      </h3>
                      <p className={`text-sm font-semibold mt-0.5 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {item.institution}
                      </p>
                    </div>

                    <div className="text-left sm:text-right flex-shrink-0">
                      <span className="inline-block px-3 py-1 rounded-xl text-sm font-mono font-bold bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 text-cyan-400 border border-cyan-500/20">
                        {item.score}
                      </span>
                      <span className={`block text-[11px] mt-1 font-mono ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {item.description && (
                    <p className={`mt-4 text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {item.description}
                    </p>
                  )}

                  {item.coursework && (
                    <div className="mt-4 pt-3 border-t border-slate-800/30">
                      <span className={`text-xs font-mono font-semibold block mb-2 ${
                        darkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}>
                        Relevant Core Coursework:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {item.coursework.map((course, cIdx) => (
                          <span
                            key={cIdx}
                            className={`px-2.5 py-1 rounded-lg text-xs font-mono border ${
                              darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
