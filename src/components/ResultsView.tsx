import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, Home, Star, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Difficulty } from '../types';

interface ResultsViewProps {
  score: number;
  total: number;
  onRestart: () => void;
  onAddAIQuestion: (question: Question) => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ score, total, onRestart, onAddAIQuestion }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const percentage = Math.round((score / total) * 100);
  
  const getFeedback = () => {
    if (percentage === 100) return { title: "完美！", message: "你已经完全掌握了这些语法点，继续保持！", color: "text-emerald-600" };
    if (percentage >= 80) return { title: "太棒了！", message: "你的语法基础非常扎实，离满分只有一步之遥。", color: "text-blue-600" };
    if (percentage >= 60) return { title: "不错哦！", message: "你已经掌握了大部分内容，再接再厉。", color: "text-amber-600" };
    return { title: "加油！", message: "语法学习需要积累，多看解析，你一定能进步。", color: "text-slate-600" };
  };

  const generateAIQuestion = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "请为初中生生成一道英语语法填空题。要求：包含一个空格（用______表示），四个选项，以及详细的解析（正确答案、语法规则、例句、常见错误）。返回 JSON 格式。",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sentence: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    text: { type: Type.STRING }
                  }
                }
              },
              correctAnswerId: { type: Type.STRING },
              explanation: {
                type: Type.OBJECT,
                properties: {
                  correctAnswer: { type: Type.STRING },
                  rule: { type: Type.STRING },
                  example: { type: Type.STRING },
                  commonMistakes: { type: Type.STRING }
                }
              },
              difficulty: { type: Type.STRING },
              category: { type: Type.STRING }
            }
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      const newQuestion: Question = {
        ...data,
        id: `ai-${Date.now()}`,
        difficulty: data.difficulty as Difficulty || Difficulty.Intermediate
      };
      onAddAIQuestion(newQuestion);
    } catch (error) {
      console.error("Failed to generate AI question:", error);
      alert("AI 生成题目失败，请稍后再试。");
    } finally {
      setIsGenerating(false);
    }
  };

  const feedback = getFeedback();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto text-center py-12 px-4"
    >
      <div className="mb-8 relative inline-block">
        <motion.div
          initial={{ rotate: -10, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="bg-yellow-400 p-6 rounded-full shadow-2xl relative z-10"
        >
          <Trophy className="w-16 h-16 text-white" />
        </motion.div>
        <div className="absolute -top-2 -right-2 bg-white p-2 rounded-full shadow-lg z-20">
          <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
        </div>
      </div>

      <h1 className={cn("text-5xl font-black mb-4", feedback.color)}>
        {score} / {total}
      </h1>
      
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">{feedback.title}</h2>
        <p className="text-slate-500 max-w-md mx-auto">{feedback.message}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        <button
          onClick={onRestart}
          className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200"
        >
          <RotateCcw className="w-5 h-5" />
          重新开始
        </button>
        <button
          onClick={generateAIQuestion}
          disabled={isGenerating}
          className="flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 text-white rounded-2xl font-bold hover:bg-brand-700 transition-all active:scale-95 shadow-xl shadow-brand-100 disabled:opacity-50"
        >
          {isGenerating ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Sparkles className="w-5 h-5" />
          )}
          AI 挑战一题
        </button>
      </div>

      <div className="mt-16 p-6 bg-brand-50 rounded-3xl border border-brand-100 text-left">
        <h3 className="font-bold text-brand-800 mb-2 flex items-center gap-2">
          <Star className="w-4 h-4" />
          学习建议
        </h3>
        <ul className="text-brand-700 text-sm space-y-2 list-disc list-inside">
          <li>重点复习你答错的题目所属的语法分类。</li>
          <li>尝试用正确的语法结构造 3 个新句子。</li>
          <li>在阅读英语课文时，主动寻找这些句法结构。</li>
        </ul>
      </div>
    </motion.div>
  );
};
