import React, { useState } from 'react';
import { ClipboardList, Plus, Loader2, CheckCircle2, Clock, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { generateProjectPlan, ProjectPlan } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

export const ProjectPlanner: React.FC = () => {
  const [description, setDescription] = useState('');
  const [plan, setPlan] = useState<ProjectPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!description.trim()) return;
    setIsLoading(true);
    try {
      const result = await generateProjectPlan(description);
      setPlan(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <ClipboardList className="text-brand-600" />
          Project Planner
        </h2>
        <p className="text-slate-600 mb-6 text-sm">
          Describe your project (e.g., "A science fair project about renewable energy" or "A history essay on the Roman Empire") and I'll help you break it down into manageable tasks.
        </p>
        <div className="flex gap-3">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What project are you working on?"
            className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 min-h-[100px] resize-none"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button onClick={handleGenerate} isLoading={isLoading} disabled={!description.trim()}>
            <Plus size={18} className="mr-2" />
            Create Project Plan
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {plan && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.projectName}</h3>
              <p className="text-slate-600 leading-relaxed">{plan.overview}</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Action Plan</h4>
              {plan.tasks.map((task, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex gap-4 p-4 rounded-xl border border-slate-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all"
                >
                  <div className="mt-1 shrink-0">
                    <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-bold text-slate-800">{task.title}</h5>
                      <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                        <Clock size={12} />
                        {task.estimatedTime}
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{task.description}</p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity self-center">
                    <ChevronRight className="text-brand-400" size={20} />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-2 text-brand-600 font-semibold">
                <CheckCircle2 size={20} />
                <span>Ready to start!</span>
              </div>
              <Button variant="outline" onClick={() => window.print()}>
                Print Plan
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
