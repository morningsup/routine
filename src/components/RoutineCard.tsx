/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { CheckCircle2, Clock, Trash2 } from "lucide-react";
import { RoutineItem } from "../types";

interface RoutineCardProps {
  item: RoutineItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const RoutineCard = ({ item, onToggle, onDelete }: RoutineCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`group relative flex items-center gap-4 p-6 rounded-[32px] bg-white border border-brand-soft shadow-sm transition-all hover:border-brand-accent ${
        item.completed ? "opacity-60" : ""
      }`}
    >
      <button
        onClick={() => onToggle(item.id)}
        className="flex-shrink-0 transition-transform hover:scale-110"
      >
        {item.completed ? (
          <div className="w-10 h-10 rounded-full bg-brand-accent flex items-center justify-center text-white">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full border-2 border-brand-muted flex items-center justify-center" />
        )}
      </button>

      <div className="flex-grow">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[10px] bg-brand-soft text-brand-sage px-3 py-0.5 rounded-full uppercase tracking-wide font-bold">
            {item.category}
          </span>
          <div className="flex items-center text-[11px] text-brand-sage font-medium ml-auto">
            <Clock className="w-3 h-3 mr-1" />
            {item.time} — {item.duration}m
          </div>
        </div>
        <h3 className={`font-semibold ${item.completed ? "line-through text-brand-sage" : "text-brand-ink"}`}>
          {item.title}
        </h3>
      </div>

      <button
        onClick={() => onDelete(item.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-brand-sage hover:text-red-500 transition-all ml-2"
        title="Delete routine"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
