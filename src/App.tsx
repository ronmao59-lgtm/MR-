import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  GraduationCap, 
  LayoutGrid, 
  Settings2, 
  Info,
  CheckCircle2,
  XCircle,
  Sparkles
} from 'lucide-react';
import { questionBank } from './data/questions';
import { Question, Difficulty, UserAnswer } from './types';
import { ExplanationCard } from './components/ExplanationCard';
import { ResultsView } from './components/ResultsView';
import { StartView } from './components/StartView';
import { cn } from './lib/utils';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [dynamicQuestions, setDynamicQuestions] = useState<Question[]>([]);
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All');

  const filteredQuestions = useMemo(() => {
    const base = difficultyFilter === 'All' ? questionBank : questionBank.filter(q => q.difficulty === difficultyFilter);
    return [...base, ...dynamicQuestions];
  }, [difficultyFilter, dynamicQuestions]);

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / filteredQuestions.length) * 100;

  const handleOptionSelect = (optionId: string) => {
    if (showExplanation) return;
    setSelectedOptionId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOptionId) return;
    
    const isCorrect = selectedOptionId === currentQuestion.correctAnswerId;
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOptionId,
      isCorrect
    };

    setAnswers([...answers, newAnswer]);
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    setSelectedOptionId(null);
    
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleAddAIQuestion = (question: Question) => {
    setDynamicQuestions([...dynamicQuestions, question]);
    setIsFinished(false);
    setCurrentQuestionIndex(filteredQuestions.length); // Jump to the new question
    setSelectedOptionId(null);
    setShowExplanation(false);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedOptionId(null);
    setShowExplanation(false);
    setAnswers([]);
    setIsFinished(false);
    setDynamicQuestions([]);
    setIsStarted(false);
  };

  const score = answers.filter(a => a.isCorrect).length;

  if (!isStarted) {
    return <StartView onStart={() => setIsStarted(true)} />;
  }

  if (isFinished) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <header className="p-6 flex items-center justify-between bg-white border-bottom border-slate-100">
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 p-2 rounded-xl">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">GrammarMaster</span>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center">
          <ResultsView 
            score={score} 
            total={filteredQuestions.length} 
            onRestart={handleRestart} 
            onAddAIQuestion={handleAddAIQuestion}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-600 p-2 rounded-xl shadow-lg shadow-brand-100">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-slate-900 leading-none">GrammarMaster</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Interactive Learning</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full">
              <LayoutGrid className="w-4 h-4 text-slate-500" />
              <select 
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value as any);
                  handleRestart();
                }}
                className="text-xs font-bold text-slate-600 bg-transparent border-none focus:ring-0 cursor-pointer"
              >
                <option value="All">全部难度</option>
                <option value={Difficulty.Beginner}>初级</option>
                <option value={Difficulty.Intermediate}>中级</option>
                <option value={Difficulty.Advanced}>高级</option>
              </select>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Settings2 className="w-5 h-5" />
              <Info className="w-5 h-5" />
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-brand-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]"
        />
      </div>

      <main className="flex-1 max-w-5xl mx-auto w-full p-6 md:p-12 flex flex-col lg:flex-row gap-12">
        {/* Left Side: Question Content */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-brand-100 text-brand-700 text-[10px] font-bold uppercase tracking-wider rounded-full">
                {currentQuestion.category}
              </span>
              <span className={cn(
                "px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full",
                currentQuestion.difficulty === Difficulty.Beginner ? "bg-blue-50 text-blue-600" :
                currentQuestion.difficulty === Difficulty.Intermediate ? "bg-amber-50 text-amber-600" :
                "bg-rose-50 text-rose-600"
              )}>
                {currentQuestion.difficulty}
              </span>
            </div>
            
            <div className="relative">
              <div className="absolute -left-6 top-0 text-slate-200 font-serif text-6xl select-none">“</div>
              <h2 className="text-3xl md:text-4xl font-serif font-medium leading-relaxed text-slate-800 pt-4">
                {currentQuestion.sentence.split('______').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className={cn(
                        "inline-block min-w-[120px] border-b-4 mx-2 text-center transition-all duration-300",
                        selectedOptionId 
                          ? "border-brand-500 text-brand-600" 
                          : "border-slate-200 text-slate-300"
                      )}>
                        {selectedOptionId 
                          ? currentQuestion.options.find(o => o.id === selectedOptionId)?.text 
                          : "______"}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </h2>
            </div>
          </div>

          <div className="hidden lg:block p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded-xl">
                <Sparkles className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">小贴士</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  仔细观察空格前后的词汇关系。如果是连接两个句子，可能需要连词；如果是修饰名词，可能需要定语从句。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Options & Actions */}
        <div className="w-full lg:w-[400px] space-y-6">
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionSelect(option.id)}
                disabled={showExplanation}
                className={cn(
                  "group relative flex items-center justify-between p-5 rounded-2xl border-2 text-left transition-all duration-200 active:scale-[0.98]",
                  selectedOptionId === option.id
                    ? "bg-brand-50 border-brand-500 shadow-lg shadow-brand-100"
                    : "bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center font-bold transition-colors",
                    selectedOptionId === option.id
                      ? "bg-brand-500 text-white"
                      : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                  )}>
                    {option.id.toUpperCase()}
                  </div>
                  <span className={cn(
                    "text-lg font-medium",
                    selectedOptionId === option.id ? "text-brand-900" : "text-slate-700"
                  )}>
                    {option.text}
                  </span>
                </div>
                {selectedOptionId === option.id && (
                  <CheckCircle2 className="w-6 h-6 text-brand-500" />
                )}
              </button>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!selectedOptionId || showExplanation}
            className={cn(
              "w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2",
              !selectedOptionId || showExplanation
                ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none"
                : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
            )}
          >
            提交答案
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-between px-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
            <span>Question {currentQuestionIndex + 1} of {filteredQuestions.length}</span>
            <span>Score: {score}</span>
          </div>
        </div>
      </main>

      {/* Explanation Modal */}
      <AnimatePresence>
        {showExplanation && selectedOptionId && (
          <ExplanationCard
            question={currentQuestion}
            selectedOptionId={selectedOptionId}
            onClose={() => setShowExplanation(false)}
            onNext={handleNext}
            isLast={currentQuestionIndex === filteredQuestions.length - 1}
          />
        )}
      </AnimatePresence>

      {/* Footer / Mobile Hint */}
      <footer className="lg:hidden p-6 bg-white border-t border-slate-100">
        <div className="flex items-center gap-3 text-slate-400 text-sm">
          <Info className="w-4 h-4" />
          <span>点击选项进行选择，点击提交查看解析。</span>
        </div>
      </footer>
    </div>
  );
}
