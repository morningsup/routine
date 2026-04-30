/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Sparkles, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { suggestRoutine } from "../lib/gemini";
import { RoutineItem } from "../types";

interface AIPlannerProps {
  onSuggest: (items: RoutineItem[]) => void;
  onClose: () => void;
}

export function AIPlanner({ onSuggest, onClose }: AIPlannerProps) {
  const [goal, setGoal] = useState("");
  const [preference, setPreference] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!goal) return;

    setLoading(true);
    try {
      const suggestions = await suggestRoutine(goal, preference);
      onSuggest(suggestions);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-ink/20 backdrop-blur-md"
    >
      <div className="bg-white w-full max-w-md rounded-[40px] p-8 md:p-10 shadow-2xl border border-brand-soft">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-soft rounded-2xl">
              <Sparkles className="w-5 h-5 text-brand-accent" />
            </div>
            <h2 className="text-2xl font-serif italic font-bold text-brand-accent">AI 루틴 플래너</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-brand-bg rounded-full transition-colors border border-brand-soft">
            <X className="w-5 h-5 text-brand-sage" />
          </button>
        </div>

        <form onSubmit={handleGenerate} className="space-y-8">
          <div className="space-y-3">
            <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-brand-sage ml-1">
              주요 목표가 무엇인가요?
            </label>
            <input
              autoFocus
              type="text"
              placeholder="예: 코딩 공부, 다이어트, 숙면"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full px-6 py-4 rounded-3xl border border-brand-soft focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 transition-all text-brand-ink placeholder:text-brand-sage/50"
              required
            />
          </div>

          <div className="space-y-3">
            <label className="block text-[10px] font-bold uppercase tracking-[0.15em] text-brand-sage ml-1">
              특별한 선호도가 있나요? (선택)
            </label>
            <textarea
              placeholder="예: 저는 유행에 민감해요, 밤에 더 집중이 잘 돼요, 간단하게 만들어줘"
              value={preference}
              onChange={(e) => setPreference(e.target.value)}
              rows={3}
              className="w-full px-6 py-4 rounded-[32px] border border-brand-soft focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 transition-all resize-none text-brand-ink placeholder:text-brand-sage/50"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !goal}
            className="w-full py-5 bg-brand-accent text-white rounded-full font-bold shadow-lg hover:shadow-brand-accent/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                계획 세우는 중...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 fill-white" />
                루틴 생성하기
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
