import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ProjectDemoModal({ isOpen, onClose, darkMode }) {
  if (!isOpen) return null;

  const { placeholderProject } = portfolioData;
  const demoData = placeholderProject.interactiveDemoData;

  const [tasks, setTasks] = useState(() => {
    return demoData.initialTasks;
  });
  const [streak, setStreak] = useState(demoData.initialStreak);
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [filter, setFilter] = useState('all');

  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const totalCount = tasks.length;
  const progressPct = Math.round((completedCount / (totalCount || 1)) * 100);

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status: t.status === 'completed' ? 'pending' : 'completed'
        };
      }
      return t;
    }));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      category: 'Fresher Task',
      status: 'pending'
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
  };

  const handleCheckIn = () => {
    if (!hasCheckedInToday) {
      setStreak(streak + 1);
      setHasCheckedInToday(true);
    }
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'completed') return t.status === 'completed';
    if (filter === 'pending') return t.status !== 'completed';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-4xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[90vh] ${
          darkMode ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Window Header */}
        <div className={`px-5 py-4 border-b flex items-center justify-between ${
          darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold">
                  DevPulse — Live Interactive Demo
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-semibold">
                  Live React Sandbox
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Interactive frontend state demo built into this portfolio
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition-colors ${
              darkMode ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Modal Body / Interactive App UI */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Top Banner Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Streak Counter */}
            <div className={`p-4 rounded-xl border flex items-center justify-between ${
              darkMode ? 'bg-slate-800/60 border-slate-700/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div>
                <span className="text-xs text-slate-400 block font-mono">Current Streak</span>
                <span className="text-2xl font-black text-amber-400 font-mono flex items-center gap-1.5">
                  🔥 {streak} Days
                </span>
              </div>
              <button
                onClick={handleCheckIn}
                disabled={hasCheckedInToday}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  hasCheckedInToday
                    ? 'bg-emerald-500/20 text-emerald-400 cursor-default'
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm active:scale-95'
                }`}
              >
                {hasCheckedInToday ? '✓ Done' : '+ Log Today'}
              </button>
            </div>

            {/* Solved Problems */}
            <div className={`p-4 rounded-xl border flex items-center justify-between ${
              darkMode ? 'bg-slate-800/60 border-slate-700/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div>
                <span className="text-xs text-slate-400 block font-mono">LeetCode Solved</span>
                <span className="text-2xl font-black text-cyan-400 font-mono">
                  {demoData.solvedCount} / {demoData.targetCount}
                </span>
              </div>
              <span className="text-xs font-mono text-cyan-400 font-semibold">
                Target 250
              </span>
            </div>

            {/* Tasks Progress */}
            <div className={`p-4 rounded-xl border flex flex-col justify-between ${
              darkMode ? 'bg-slate-800/60 border-slate-700/80' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">Sprint Completion</span>
                <span className="text-sm font-bold font-mono text-indigo-400">{progressPct}%</span>
              </div>
              <div className="w-full bg-slate-700/40 rounded-full h-2 mt-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Add New Task Form */}
          <form onSubmit={handleAddTask} className="flex gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add a new problem or task (e.g. Implement Merge Sort)..."
              className={`flex-1 px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                darkMode 
                  ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' 
                  : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-sm font-semibold transition-all shadow-md shadow-cyan-500/20 active:scale-95"
            >
              Add Task
            </button>
          </form>

          {/* Interactive Tasks List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold font-mono text-cyan-400 uppercase tracking-wider">
                Daily Sprint Tasks ({completedCount}/{totalCount} Completed)
              </h4>
              <div className="flex gap-1 text-xs">
                {['all', 'pending', 'completed'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2.5 py-1 rounded-lg capitalize transition-colors ${
                      filter === f
                        ? 'bg-cyan-500/20 text-cyan-400 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {filteredTasks.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-400 border border-dashed rounded-xl">
                  No tasks found in this view.
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTaskStatus(task.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between gap-3 transition-all ${
                      task.status === 'completed'
                        ? darkMode
                          ? 'bg-slate-900/50 border-slate-800/80 text-slate-400'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                        : darkMode
                          ? 'bg-slate-800/70 border-slate-700 hover:border-cyan-500/50 text-white'
                          : 'bg-white border-slate-200 hover:border-indigo-300 text-slate-900 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                        task.status === 'completed'
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-500'
                      }`}>
                        {task.status === 'completed' && (
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${task.status === 'completed' ? 'line-through text-slate-500' : 'font-medium'}`}>
                        {task.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-700/30 text-slate-400 border border-slate-700/40">
                        {task.category}
                      </span>
                      <span className={`text-xs font-semibold ${
                        task.status === 'completed' ? 'text-emerald-400' : 'text-amber-400'
                      }`}>
                        {task.status === 'completed' ? 'Done' : 'Click to Done'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Under The Hood Note */}
          <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
            darkMode ? 'bg-cyan-950/20 border-cyan-900/40 text-cyan-300' : 'bg-cyan-50 border-cyan-200 text-cyan-900'
          }`}>
            <span className="font-bold">Under the Hood:</span> This demo runs on React state hooks (<code className="font-mono bg-cyan-900/30 px-1 py-0.5 rounded">useState</code>, <code className="font-mono bg-cyan-900/30 px-1 py-0.5 rounded">useEffect</code>), dynamically calculating progress, handling additions, state toggling, and rendering 100% on the client.
          </div>

        </div>

        {/* Modal Footer */}
        <div className={`px-6 py-4 border-t flex flex-wrap items-center justify-between gap-3 ${
          darkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <span className="text-xs text-slate-400">
            Showcasing clean React component state & UX principles
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-white transition-colors"
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}
