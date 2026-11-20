import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, darkMode }) {
  if (!isOpen) return null;

  const { personal, education, experience, skills, certifications, achievements } = portfolioData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[92vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Bar */}
        <div className={`px-5 py-3.5 border-b flex items-center justify-between print:hidden ${
          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold font-mono">
              Ayushi_Shah_Resume.pdf
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono">
              Fresher Software Developer
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white flex items-center gap-1.5 hover:from-cyan-400 hover:to-indigo-500 shadow-sm"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print / Save PDF
            </button>

            <button
              onClick={onClose}
              className={`p-1.5 rounded-lg transition-colors ${
                darkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Resume Sheet Content (Printable formatted) */}
        <div id="printable-resume" className="p-6 sm:p-10 overflow-y-auto space-y-6 text-slate-900 bg-white selection:bg-cyan-100 font-sans print:p-0 print:overflow-visible">
          
          {/* Header */}
          <div className="text-center pb-4 border-b border-slate-300">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 uppercase">
              {personal.name}
            </h1>
            <p className="text-xs text-slate-700 mt-1 font-medium">
              +91-8851225875 &bull; {personal.location}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-blue-700 mt-1.5 font-mono">
              <a href={`mailto:${personal.email}`} className="hover:underline">{personal.email}</a>
              <span>&bull;</span>
              <a href={personal.github} target="_blank" rel="noreferrer" className="hover:underline">github.com/{personal.githubUsername}</a>
              <span>&bull;</span>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/ayushi-shah-89b7092a8</a>
            </div>
          </div>

          {/* ACADEMIC DETAILS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-1 border-l-4 border-slate-700 mb-3">
              Academic Details
            </h2>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-300 text-slate-700 font-semibold">
                  <th className="py-1.5 px-2">Examination</th>
                  <th className="py-1.5 px-2">University / School</th>
                  <th className="py-1.5 px-2 text-center">Year</th>
                  <th className="py-1.5 px-2 text-right">CGPA / %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-1.5 px-2 font-medium">Graduation (BCA)</td>
                  <td className="py-1.5 px-2">J.C. Bose University of Science and Technology, YMCA</td>
                  <td className="py-1.5 px-2 text-center">Completed</td>
                  <td className="py-1.5 px-2 text-right font-semibold">8.02 / 10 CGPA</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-medium">Intermediate - Science</td>
                  <td className="py-1.5 px-2">Rawal Convent School</td>
                  <td className="py-1.5 px-2 text-center">2023</td>
                  <td className="py-1.5 px-2 text-right font-semibold">85.2%</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2 font-medium">Matriculation</td>
                  <td className="py-1.5 px-2">Rawal Convent School</td>
                  <td className="py-1.5 px-2 text-center">2021</td>
                  <td className="py-1.5 px-2 text-right font-semibold">90.4%</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* EXPERIENCE */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-1 border-l-4 border-slate-700 mb-2">
              Experience
            </h2>
            <div className="text-xs space-y-1.5">
              <div className="flex justify-between items-center font-bold text-slate-900">
                <span>&bull; EA IMMIGRATIONS (Web Developer Intern)</span>
              </div>
              <ul className="list-disc list-inside pl-3 space-y-1 text-slate-700">
                <li>Developed and maintained 10+ responsive websites using HTML, CSS, JavaScript, improving page load speed by 65%.</li>
                <li>Integrated lead-generation forms and SEO tools, boosting website inquiries by 80%.</li>
                <li>Deployed and managed websites on WordPress, achieving 99.9% uptime and smooth user experience.</li>
              </ul>
            </div>
          </div>

          {/* PROJECTS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-1 border-l-4 border-slate-700 mb-2">
              Projects
            </h2>
            <div className="text-xs space-y-3">
              {/* Featured Placeholder Project */}
              <div>
                <span className="font-bold text-slate-900">&bull; DevPulse (Developer Activity & Sprint Hub) — React.js Application</span>
                <ul className="list-disc list-inside pl-3 space-y-0.5 text-slate-700 mt-0.5">
                  <li>Engineered a responsive single-page application for developers to track LeetCode practice and manage daily coding sprints.</li>
                  <li>Utilized React hooks (useState, useEffect) for client-side state transitions and local data persistence.</li>
                </ul>
              </div>

              {/* Personal Web Portfolio */}
              <div>
                <span className="font-bold text-slate-900">&bull; Personal Web Portfolio — React & Frontend</span>
                <ul className="list-disc list-inside pl-3 space-y-0.5 text-slate-700 mt-0.5">
                  <li>Designed and deployed a responsive digital portfolio built with modern front-end technologies.</li>
                  <li>Improved page load performance by 70% through optimized images and clean code structure.</li>
                  <li>Integrated social media links and smooth navigation for enhanced user engagement.</li>
                </ul>
              </div>

              {/* Tic Tac Toe Web Game */}
              <div>
                <span className="font-bold text-slate-900">&bull; Tic Tac Toe Web Game — Vanilla JavaScript</span>
                <ul className="list-disc list-inside pl-3 space-y-0.5 text-slate-700 mt-0.5">
                  <li>Interactive Game built with HTML, CSS, and JavaScript.</li>
                  <li>Developed a 2-player interactive Tic Tac Toe web game with real-time win detection logic.</li>
                  <li>Reduced execution time by 35% through efficient DOM manipulation and event handling.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* TECHNICAL SKILLS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-1 border-l-4 border-slate-700 mb-2">
              Technical Skills
            </h2>
            <div className="text-xs space-y-1.5 text-slate-800">
              <p><strong className="text-slate-900">&bull; Programming Languages:</strong> Java, C++, Python, C</p>
              <p><strong className="text-slate-900">&bull; Web Technologies:</strong> HTML5, CSS3, JavaScript (ES6+), React.js, Node.js</p>
              <p><strong className="text-slate-900">&bull; Databases:</strong> MySQL</p>
              <p><strong className="text-slate-900">&bull; Core CS Fundamentals:</strong> Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Operating Systems (OS), Database Management Systems (DBMS), Computer Networks (CN)</p>
              <p><strong className="text-slate-900">&bull; Tools & Platforms:</strong> Git, GitHub, Linux, Google Cloud (basic), WordPress</p>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-1 border-l-4 border-slate-700 mb-2">
              Certifications
            </h2>
            <div className="text-xs grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-800">
              <p>&bull; WordPress &mdash; Coursera</p>
              <p>&bull; Python for Beginners &mdash; Simplilearn | SkillUp</p>
              <p>&bull; Web Development for Beginners &mdash; Simplilearn | SkillUp</p>
              <p>&bull; Google Cloud Gen AI &mdash; GDSC JCBOSEUST</p>
              <p>&bull; Software Engineer Intern &mdash; HackerRank</p>
            </div>
          </div>

          {/* ACHIEVEMENTS */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-1 border-l-4 border-slate-700 mb-2">
              Achievements
            </h2>
            <div className="text-xs space-y-1 text-slate-800">
              <p><strong className="text-slate-900">&bull; Leadership:</strong> Served as House Captain and Discipline Captain during school years, leading a team of 100+ students and organizing multiple inter-house events.</p>
              <p><strong className="text-slate-900">&bull; Problem Solving:</strong> Solved 200+ coding problems on LeetCode, strengthening skills in Data Structures and Algorithms.</p>
              <p><strong className="text-slate-900">&bull; Google Facilitator Program:</strong> Always participated in the Google Facilitator Program and earned goodies at the arcade champion milestone every time.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
