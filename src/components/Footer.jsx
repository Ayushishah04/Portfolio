import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer({ darkMode }) {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`py-12 border-t ${
      darkMode ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-slate-200 bg-white text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-cyan-500/20">
              AS
            </div>
            <div>
              <span className={`text-base font-bold font-mono ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Ayushi Shah
              </span>
              <span className="block text-xs text-cyan-400 font-mono">
                Fresher Software Developer &bull; YMCA '26
              </span>
            </div>
          </div>

          {/* Center Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-medium">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#project" className="hover:text-cyan-400 transition-colors">Project</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#education" className="hover:text-cyan-400 transition-colors">Education</a>
            <a href="#certifications" className="hover:text-cyan-400 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>

          {/* Right Action: Back To Top */}
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-mono transition-all ${
                darkMode ? 'border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-slate-700' : 'border-slate-200 bg-slate-100 text-slate-700 hover:text-slate-900'
              }`}
            >
              <span>Back to Top</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-8 pt-8 border-t border-slate-800/40 text-center text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            &copy; {new Date().getFullYear()} Ayushi Shah. All rights reserved. Built with React & Tailwind CSS.
          </p>
          <p className="text-cyan-500 font-mono">
            Optimized for Fresher Software Developer Roles
          </p>
        </div>
      </div>
    </footer>
  );
}
