import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications({ darkMode }) {
  const { certifications, achievements } = portfolioData;

  return (
    <section id="certifications" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40">
            Credentials & Recognition
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Certifications & Achievements
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Demonstrated continuous learning and active participation in competitive programming, cloud initiatives, and leadership.
          </p>
        </div>

        {/* Two-Column Grid: Certifications Left, Achievements Right */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Certifications */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className={`text-xl font-bold flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <span className="text-cyan-400">📜</span> Verified Certifications
              </h3>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                {certifications.length} Credentials
              </span>
            </div>

            {certifications.map((cert, idx) => (
              <div 
                key={idx}
                className={`p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  darkMode ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-cyan-400 mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold flex-shrink-0">
                    {cert.badge}
                  </span>
                </div>
                <p className={`mt-2 text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {cert.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Key Achievements & Leadership */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className={`text-xl font-bold flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <span className="text-amber-400">🏆</span> Key Achievements & Milestones
              </h3>
              <span className="text-xs font-mono text-amber-400 font-semibold">
                Highlights
              </span>
            </div>

            {achievements.map((ach, idx) => (
              <div 
                key={idx}
                className={`p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  darkMode 
                    ? 'bg-slate-900/60 border-slate-800 hover:border-amber-500/30' 
                    : 'bg-white border-slate-200 shadow-sm hover:border-amber-300'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                    {ach.category}
                  </span>
                </div>
                <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {ach.title}
                </h4>
                <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {ach.description}
                </p>
              </div>
            ))}

            {/* LeetCode Profile Highlight Box */}
            <div className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-gradient-to-r from-amber-950/20 via-slate-900 to-amber-950/10 border-amber-800/30' : 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg flex-shrink-0">
                  ⚡
                </div>
                <div>
                  <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Active Algorithmic Practice
                  </h4>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Consistently tackling Medium & Easy problems on LeetCode focusing on Two Pointers, Sliding Window, Trees, and DP.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
