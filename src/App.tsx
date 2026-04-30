/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { Plus, Sparkles, Calendar, Zap, LayoutDashboard, Settings, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { RoutineItem } from "./types";
import { RoutineCard } from "./components/RoutineCard";
import { AIPlanner } from "./components/AIPlanner";

export default function App() {
  const [routines, setRoutines] = useState<RoutineItem[]>(() => {
    const saved = localStorage.getItem("routine-zen-list");
    return saved ? JSON.parse(saved) : [
      { id: '1', title: '아침 수분 섭취', time: '07:30', duration: 5, completed: false, category: 'health' },
      { id: '2', title: '몰입 업무 세션', time: '09:00', duration: 120, completed: false, category: 'work' },
      { id: '3', title: '가벼운 명상', time: '13:00', duration: 10, completed: false, category: 'rest' },
    ];
  });
  
  const [showAIPlanner, setShowAIPlanner] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("routine-zen-list", JSON.stringify(routines));
  }, [routines]);

  const toggleRoutine = (id: string) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const deleteRoutine = (id: string) => {
    setRoutines(prev => prev.filter(r => r.id !== id));
  };

  const addManualRoutine = () => {
    if (!newTitle) return;
    const newItem: RoutineItem = {
      id: Date.now().toString(),
      title: newTitle,
      time: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      duration: 30,
      completed: false,
      category: 'personal'
    };
    setRoutines(prev => [...prev, newItem].sort((a, b) => a.time.localeCompare(b.time)));
    setNewTitle("");
    setIsAdding(false);
  };

  const progress = useMemo(() => {
    if (routines.length === 0) return 0;
    return Math.round((routines.filter(r => r.completed).length / routines.length) * 100);
  }, [routines]);

  const sortedRoutines = useMemo(() => {
    return [...routines].sort((a, b) => a.time.localeCompare(b.time));
  }, [routines]);

  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="min-h-screen pb-24 md:pb-8 flex flex-col bg-brand-bg text-brand-ink selection:bg-brand-accent/20">
      <div className="max-w-6xl mx-auto w-full p-6 md:p-10 flex flex-col gap-10">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-brand-muted pb-8 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif italic text-brand-accent mb-2">나의 하루 루틴</h1>
            <p className="text-brand-sage uppercase tracking-widest text-xs font-bold">{today}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold">사용자 님</p>
              <p className="text-xs text-brand-sage font-medium">{progress}% 완료됨</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-brand-soft border-2 border-brand-accent flex items-center justify-center text-lg font-serif italic font-bold text-brand-accent">
              R
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <main className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Routine List Column */}
          <section className="md:col-span-7 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-sage">오늘의 계획</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsAdding(true)}
                  className="p-1 px-3 text-[10px] font-bold uppercase tracking-wider border border-brand-muted rounded-full hover:border-brand-accent transition-colors"
                >
                  루틴 추가 +
                </button>
                <button
                  onClick={() => setShowAIPlanner(true)}
                  className="p-1 px-3 text-[10px] bg-brand-accent text-white font-bold uppercase tracking-wider rounded-full hover:opacity-90 transition-opacity flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  AI 플래너
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <AnimatePresence mode="popLayout">
                {isAdding && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="p-6 bg-white rounded-[32px] border-2 border-dashed border-brand-muted shadow-sm"
                  >
                    <div className="flex gap-3">
                      <input
                        autoFocus
                        placeholder="새로운 습관을 입력하세요..."
                        className="flex-grow bg-transparent outline-none py-1 font-medium text-lg"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addManualRoutine()}
                      />
                      <button 
                        onClick={addManualRoutine}
                        className="px-6 py-2 bg-brand-accent text-white rounded-full text-xs font-bold"
                      >
                        저장
                      </button>
                      <button 
                        onClick={() => setIsAdding(false)}
                        className="p-2 text-brand-sage hover:text-brand-ink transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {sortedRoutines.length > 0 ? (
                  sortedRoutines.map((routine) => (
                    <div key={routine.id}>
                      <RoutineCard
                        item={routine}
                        onToggle={toggleRoutine}
                        onDelete={deleteRoutine}
                      />
                    </div>
                  ))
                ) : (
                  <div className="py-20 text-center bg-white/50 rounded-[40px] border border-brand-muted border-dashed">
                    <Calendar className="w-10 h-10 text-brand-soft mx-auto mb-4" />
                    <p className="text-brand-sage font-medium italic font-serif text-lg">아직 계획된 루틴이 없습니다.</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Insights & Progress Column */}
          <section className="md:col-span-5 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-brand-accent rounded-[40px] p-8 md:p-10 text-white flex flex-col justify-between h-[320px] shadow-xl relative overflow-hidden"
            >
              <div className="relative z-10">
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 mb-6 font-bold">Progress Insight</p>
                <h2 className="text-4xl font-serif italic leading-[1.1] mb-6">
                  오늘 당신은<br/>계획의 {progress}%를<br/>완료했습니다.
                </h2>
              </div>
              <div className="relative z-10 flex items-center gap-4 mt-auto">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-brand-sage border-2 border-brand-accent flex items-center justify-center font-serif italic text-xs">A</div>
                  <div className="w-10 h-10 rounded-full bg-brand-soft border-2 border-brand-accent flex items-center justify-center font-serif italic text-xs text-brand-accent">B</div>
                  <div className="w-10 h-10 rounded-full bg-white border-2 border-brand-accent flex items-center justify-center font-serif italic text-xs text-brand-accent">C</div>
                </div>
                <p className="text-[10px] opacity-70 uppercase tracking-widest font-bold leading-tight">3 more goals to reach your weekly streak</p>
              </div>
              {/* Decorative Circle */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[40px] p-8 md:p-10 border border-brand-soft shadow-sm flex flex-col gap-6"
            >
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-sage">마인드풀 노트</h2>
              <div className="flex-1 italic font-serif text-brand-accent text-xl leading-relaxed">
                "속도가 아니라 방향이 중요합니다. 작은 습관의 반복이 결국 당신의 미래를 결정합니다."
              </div>
              <div className="mt-4 pt-6 border-t border-brand-soft">
                <button 
                  onClick={() => setShowAIPlanner(true)}
                  className="w-full bg-brand-bg text-brand-accent py-4 rounded-full text-sm font-bold hover:bg-brand-soft transition-all border border-brand-muted flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  새로운 계획 추가하기
                </button>
              </div>
            </motion.div>
          </section>
        </main>
      </div>

      {/* Footer Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-white/90 backdrop-blur-md px-10 py-4 rounded-full flex gap-10 shadow-2xl border border-brand-soft">
          <button className="text-brand-accent font-bold border-b-2 border-brand-accent pb-1 text-sm tracking-wide">Home</button>
          <button className="text-brand-sage hover:text-brand-accent font-bold text-sm tracking-wide flex items-center gap-2">
            <LayoutDashboard className="w-4 h-4" />
            Insights
          </button>
          <button className="text-brand-sage hover:text-brand-accent font-bold text-sm tracking-wide flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </nav>

      {/* AI Planner Modal */}
      <AnimatePresence>
        {showAIPlanner && (
          <AIPlanner
            onSuggest={(items) => setRoutines(prev => [...prev, ...items].sort((a, b) => a.time.localeCompare(b.time)))}
            onClose={() => setShowAIPlanner(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
