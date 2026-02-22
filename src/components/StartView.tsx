import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Play, BookCheck, Zap, Target, Sparkles } from 'lucide-react';

interface StartViewProps {
  onStart: () => void;
}

export const StartView: React.FC<StartViewProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100/30 rounded-full blur-3xl" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 p-8 md:p-16 relative z-10 border border-slate-100"
      >
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Logo/Icon */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, delay: 0.2 }}
            className="bg-brand-600 p-5 rounded-3xl shadow-xl shadow-brand-200"
          >
            <GraduationCap className="w-12 h-12 text-white" />
          </motion.div>

          {/* Title Section */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight">
              MR 英语小测试
            </h1>
            <p className="text-lg md:text-xl text-slate-500 font-medium max-w-xl mx-auto">
              专为初中生打造的情境化语法练习平台。通过即时反馈与深度解析，助你攻克语法难关。
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full py-8">
            {[
              { icon: BookCheck, title: "情境化练习", desc: "真实语境下的填空挑战", color: "text-blue-600", bg: "bg-blue-100" },
              { icon: Zap, title: "即时反馈", desc: "提交即判，错题高亮", color: "text-blue-600", bg: "bg-blue-100" },
              { icon: Target, title: "深度解析", desc: "规则详解与常见错误辨析", color: "text-blue-600", bg: "bg-blue-100" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="p-6 rounded-3xl border border-slate-50 bg-slate-50/50 text-left space-y-3"
              >
                <div className={`${feature.bg} p-3 rounded-2xl inline-block`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="font-bold text-slate-800">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Start Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            className="group relative flex items-center gap-3 px-12 py-5 bg-slate-900 text-white rounded-full font-bold text-xl shadow-2xl shadow-slate-300 transition-all hover:bg-slate-800"
          >
            <Play className="w-6 h-6 fill-current" />
            开始测试
            <Sparkles className="w-5 h-5 text-yellow-400 absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          {/* Footer Info */}
          <div className="pt-8 flex items-center gap-6 text-slate-400 text-sm font-medium">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-500" />
              8道经典题型
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              3种难度级别
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              AI 动态出题
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
