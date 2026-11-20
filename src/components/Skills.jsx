import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills({ darkMode }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const { categories } = portfolioData.skills;

  const tabs = [
    { id: 'all', label: 'All Skills' },
    { id: 'languages', label: 'Languages' },
    { id: 'web', label: 'Web Development' },
    { id: 'core-cs', label: 'Core CS' },
    { id: 'tools', label: 'Databases & Tools' }
  ];

  const filteredCategories = activeCategory === 'all' 
    ? categories 
    : categories.filter(c => c.id === activeCategory);

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-800/40">
            Technical Repertoire
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Skills & Technical Competencies
          </h2>
          <p className={`mt-4 text-base leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-600'
          }`}>
            Comprehensive technical foundation verified across university coursework, 200+ LeetCode practice problems, and hands-on web projects.
          </p>

          {/* Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/25 scale-105'
                    : darkMode
                      ? 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 hover:text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="mt-12 space-y-10">
          {filteredCategories.map((category) => (
            <div 
              key={category.id} 
              className={`p-6 sm:p-8 rounded-2xl border transition-all ${
                darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800/40 gap-2">
                <div>
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {category.name}
                  </h3>
                  <p className={`text-xs sm:text-sm mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {category.description}
                  </p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 self-start sm:self-auto font-medium">
                  {category.items.length} skills listed
                </span>
              </div>

              {/* Skills Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                {category.items.map((skill, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
                      skill.highlight
                        ? darkMode
                          ? 'bg-slate-800/80 border-cyan-500/40 shadow-sm shadow-cyan-500/10'
                          : 'bg-cyan-50/50 border-cyan-200 shadow-sm'
                        : darkMode
                          ? 'bg-slate-800/40 border-slate-800 hover:border-slate-700'
                          : 'bg-slate-50 border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {skill.name}
                      </span>
                      {skill.highlight && (
                        <span className="w-2 h-2 rounded-full bg-cyan-400" title="Key Focus" />
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[11px] font-mono">
                      <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
                        Level:
                      </span>
                      <span className={`font-semibold ${
                        skill.highlight ? 'text-cyan-400' : darkMode ? 'text-slate-300' : 'text-slate-700'
                      }`}>
                        {skill.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
