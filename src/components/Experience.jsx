import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Experience({ darkMode }) {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40">
            Internship & Practical Exposure
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Work & Internship Experience
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Demonstrated real-world results in performance optimization, client responsiveness, and web workflows during internship.
          </p>
        </div>

        {/* Experience Timeline / Cards */}
        <div className="mt-14 max-w-4xl mx-auto space-y-8">
          {experience.map((exp, idx) => (
            <div 
              key={idx}
              className={`p-6 sm:p-8 rounded-3xl border transition-all duration-300 hover:shadow-xl ${
                darkMode ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/40">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-md shadow-cyan-500/20">
                    EA
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className="text-sm font-semibold text-cyan-400">
                        {exp.company}
                      </span>
                      <span className="text-slate-500">•</span>
                      <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    {exp.period}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    Fresher Internship
                  </span>
                </div>
              </div>

              {/* Achievements & Bullet Points */}
              <div className="mt-6">
                <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 ${
                  darkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  Key Contributions & Quantifiable Impact:
                </h4>
                <ul className="space-y-3.5">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed">
                      <div className="w-5 h-5 rounded-md bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                        &rarr;
                      </div>
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Skills Applied Tag Pills */}
              <div className="mt-6 pt-5 border-t border-slate-800/40 flex flex-wrap items-center gap-2">
                <span className={`text-xs font-mono ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Tech & Tools Used:
                </span>
                {exp.skillsLearned.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono border ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
