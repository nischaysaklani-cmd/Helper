import React, { useState } from 'react';
import { 
  MessageSquare, 
  ClipboardList, 
  BookOpen, 
  LayoutDashboard, 
  GraduationCap,
  Sparkles,
  ChevronRight,
  Github,
  Twitter
} from 'lucide-react';
import { ChatInterface } from './components/ChatInterface';
import { ProjectPlanner } from './components/ProjectPlanner';
import { StudyTools } from './components/StudyTools';
import { motion, AnimatePresence } from 'motion/react';

type View = 'dashboard' | 'homework' | 'projects' | 'study';

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'homework', name: 'Homework Help', icon: MessageSquare },
    { id: 'projects', name: 'Project Planner', icon: ClipboardList },
    { id: 'study', name: 'Study Tools', icon: BookOpen },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-brand-600 p-2 rounded-xl text-white">
            <GraduationCap size={24} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">StudyBuddy</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeView === item.id 
                  ? 'bg-brand-50 text-brand-700 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={20} />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="bg-slate-900 rounded-2xl p-4 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-xs font-medium text-slate-400 mb-1">PRO PLAN</p>
              <p className="text-sm font-bold mb-3">Unlock AI Power</p>
              <button className="w-full bg-white text-slate-900 text-xs font-bold py-2 rounded-lg hover:bg-slate-100 transition-colors">
                Upgrade Now
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 bg-brand-500/20 w-24 h-24 rounded-full blur-2xl group-hover:scale-150 transition-transform" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {navItems.find(i => i.id === activeView)?.name}
            </h2>
            <p className="text-slate-500 text-sm">Welcome back, Student! Ready to learn?</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white border border-slate-200 rounded-full px-4 py-2 flex items-center gap-2 shadow-sm">
              <Sparkles size={16} className="text-brand-500" />
              <span className="text-sm font-bold text-slate-700">1,240 XP</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://picsum.photos/seed/student/100/100" alt="Avatar" referrerPolicy="no-referrer" />
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeView === 'dashboard' && (
              <div className="space-y-8">
                {/* Hero Card */}
                <div className="bg-brand-600 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl shadow-brand-200">
                  <div className="relative z-10 max-w-lg">
                    <h3 className="text-4xl font-bold mb-4 leading-tight">Master your subjects with AI-powered tools.</h3>
                    <p className="text-brand-100 mb-8 text-lg">From solving complex math problems to planning your semester projects, StudyBuddy is here to help you excel.</p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setActiveView('homework')}
                        className="bg-white text-brand-700 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition-colors flex items-center gap-2"
                      >
                        Try Homework Help <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-brand-500/50 to-transparent pointer-events-none" />
                  <GraduationCap size={200} className="absolute -right-10 -bottom-10 text-brand-500/30 rotate-12" />
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group" onClick={() => setActiveView('homework')}>
                    <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <MessageSquare size={24} />
                    </div>
                    <h4 className="font-bold text-lg mb-2">Homework Help</h4>
                    <p className="text-slate-500 text-sm">Get instant explanations and step-by-step solutions for any subject.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group" onClick={() => setActiveView('projects')}>
                    <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <ClipboardList size={24} />
                    </div>
                    <h4 className="font-bold text-lg mb-2">Project Planner</h4>
                    <p className="text-slate-500 text-sm">Break down large projects into manageable tasks and stay organized.</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer group" onClick={() => setActiveView('study')}>
                    <div className="bg-orange-100 text-orange-600 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <BookOpen size={24} />
                    </div>
                    <h4 className="font-bold text-lg mb-2">Study Tools</h4>
                    <p className="text-slate-500 text-sm">Generate summaries, flashcards, and practice quizzes in seconds.</p>
                  </div>
                </div>

                {/* Recent Activity / Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="font-bold text-lg mb-6">Your Progress</h4>
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-600 font-medium">Weekly Goal</span>
                          <span className="text-slate-900 font-bold">75%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-brand-500 h-full w-3/4 rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-4 rounded-xl">
                          <p className="text-xs text-slate-500 mb-1">Questions Asked</p>
                          <p className="text-2xl font-bold text-slate-900">42</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl">
                          <p className="text-xs text-slate-500 mb-1">Tasks Completed</p>
                          <p className="text-2xl font-bold text-slate-900">18</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="font-bold text-lg mb-6">Study Tip of the Day</h4>
                    <div className="bg-brand-50 border border-brand-100 p-6 rounded-2xl">
                      <p className="text-brand-800 italic leading-relaxed">
                        "The Pomodoro Technique: Study for 25 minutes, then take a 5-minute break. It helps maintain focus and prevents burnout during long study sessions."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === 'homework' && <ChatInterface />}
            {activeView === 'projects' && <ProjectPlanner />}
            {activeView === 'study' && <StudyTools />}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
          <p>© 2024 StudyBuddy AI. Built for students, by AI.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600 transition-colors flex items-center gap-1">
              <Github size={16} /> GitHub
            </a>
            <a href="#" className="hover:text-slate-600 transition-colors flex items-center gap-1">
              <Twitter size={16} /> Twitter
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
