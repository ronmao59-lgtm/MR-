import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, AlertCircle, BookOpen, Lightbulb, ArrowRight } from 'lucide-react';
import { Question } from '../types';
import { cn } from '../lib/utils';

interface ExplanationCardProps {
  question: Question;
  selectedOptionId: string;
  onClose: () => void;
  onNext: () => void;
  isLast: boolean;
}

export const ExplanationCard: React.FC<ExplanationCardProps> = ({
  question,
  selectedOptionId,
  onClose,
  onNext,
  isLast
}) => {
  const isCorrect = selectedOptionId === question.correctAnswerId;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className={cn(
          "p-6 flex items-center justify-between",
          isCorrect ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
        )}>
          <div className="flex items-center gap-3">
            {isCorrect ? (
              <CheckCircle2 className="w-8 h-8" />
            ) : (
              <AlertCircle className="w-8 h-8" />
            )}
            <h2 className="text-xl font-bold">
              {isCorrect ? "回答正确！" : "回答错误"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto space-y-6">
          <section>
            <div className="flex items-center gap-2 text-slate-500 mb-2">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">正确答案</span>
            </div>
            <p className="text-2xl font-serif italic text-slate-800">
              {question.explanation.correctAnswer}
            </p>
          </section>

          <section className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 text-brand-600 mb-2">
              <Lightbulb className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">语法解析</span>
            </div>
            <p className="text-slate-700 leading-relaxed">
              {question.explanation.rule}
            </p>
          </section>

          <section>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">配套例句</h4>
            <p className="text-slate-600 italic bg-slate-50/50 p-3 rounded-xl border border-dashed border-slate-200">
              "{question.explanation.example}"
            </p>
          </section>

          <section>
            <h4 className="text-xs font-semibold text-rose-400 uppercase tracking-wider mb-2">常见错误辨析</h4>
            <p className="text-slate-600">
              {question.explanation.commonMistakes}
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            {isLast ? "查看结果" : "下一题"}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
