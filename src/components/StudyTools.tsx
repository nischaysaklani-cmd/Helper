import React, { useState } from 'react';
import { BookOpen, FileText, Layout, HelpCircle, Loader2, Sparkles, Download } from 'lucide-react';
import { Button } from './Button';
import { generateStudyResources } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

export const StudyTools: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeType, setActiveType] = useState<'summary' | 'flashcards' | 'quiz'>('summary');

  const handleGenerate = async (type: 'summary' | 'flashcards' | 'quiz') => {
    if (!topic.trim()) return;
    setActiveType(type);
    setIsLoading(true);
    try {
      const response = await generateStudyResources(topic, type);
      setResult(response || null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const tools = [
    { id: 'summary', name: 'Topic Summary', icon: FileText, color: 'bg-blue-500' },
    { id: 'flashcards', name: 'Flashcards', icon: Layout, color: 'bg-purple-500' },
    { id: 'quiz', name: 'Practice Quiz', icon: HelpCircle, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="text-brand-600" />
          Study Tools
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic (e.g., Photosynthesis, Civil War, Calculus)"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => handleGenerate(tool.id as any)}
                disabled={isLoading || !topic.trim()}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                  activeType === tool.id && result 
                    ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' 
                    : 'border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-slate-100'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <div className={`p-2 rounded-lg text-white ${tool.color}`}>
                  <tool.icon size={20} />
                </div>
                <div>
                  <div className="font-bold text-slate-800 text-sm">{tool.name}</div>
                  <div className="text-xs text-slate-500">Generate {tool.id}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm"
          >
            <Loader2 className="animate-spin text-brand-600 mb-4" size={40} />
            <p className="text-slate-500 font-medium">Generating your study materials...</p>
          </motion.div>
        ) : result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-brand-600 font-bold">
                <Sparkles size={20} />
                <span className="capitalize">{activeType} for {topic}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => window.print()}>
                <Download size={16} className="mr-2" />
                Save PDF
              </Button>
            </div>
            <div className="markdown-body prose prose-slate max-w-none">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};
