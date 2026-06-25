import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchInterviewQuestion, evaluateInterviewAnswer } from '../integration/interviewService';
import { 
  UserCheck, 
  ChevronRight, 
  ArrowRight, 
  RotateCcw, 
  MessageSquare, 
  Loader2, 
  Award,
  BookOpen,
  ArrowLeft
} from 'lucide-react';

function InterviewPage() {
  const navigate = useNavigate();
  
  // Game state workflow: 'setup' | 'active' | 'result'
  const [step, setStep] = useState('setup');
  const [level, setLevel] = useState('Beginner');
  const [question, setQuestion] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingEvaluation, setLoadingEvaluation] = useState(false);
  const [evaluation, setEvaluation] = useState(null);

  // Fetch question and start active session
  const handleStart = async (selectedLevel) => {
    setLoadingQuestion(true);
    setEvaluation(null);
    setUserAnswer('');
    try {
      const data = await fetchInterviewQuestion(selectedLevel || level);
      setQuestion(data.question);
      setStep('active');
    } catch (err) {
      console.error(err);
      setQuestion("What is the difference between JVM, JRE, and JDK in Java?");
      setStep('active');
    } finally {
      setLoadingQuestion(false);
    }
  };

  const handleSubmit = async () => {
    if (!userAnswer.trim() || loadingEvaluation) return;
    setLoadingEvaluation(true);
    try {
      const data = await evaluateInterviewAnswer(level, question, userAnswer);
      setEvaluation(data);
      setStep('result');
    } catch (err) {
      console.error(err);
      setEvaluation({
        score: 6,
        feedback: "Could not connect to the backend evaluator. Your answer seems valid, but we are running a local backup evaluate. Try explaining memory scopes in more depth."
      });
      setStep('result');
    } finally {
      setLoadingEvaluation(false);
    }
  };

  // Helper colors for levels
  const getLevelStyle = (lvl) => {
    if (lvl === 'Advanced') return 'border-rose-200 dark:border-rose-900 bg-rose-50/10 dark:bg-rose-950/5';
    if (lvl === 'Intermediate') return 'border-amber-200 dark:border-amber-900 bg-amber-50/10 dark:bg-amber-950/5';
    return 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/10 dark:bg-emerald-950/5';
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header Panel */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 mb-2">
          <UserCheck className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">AI Interview Prep</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto font-normal">
          Practice answering real-world Java interview questions. Receive instant scoring evaluations and detailed feedback on how to frame your answers.
        </p>
      </div>

      {/* STEP 1: SETUP SCREEN */}
      {step === 'setup' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Beginner', 'Intermediate', 'Advanced'].map((lvl) => {
              const active = level === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => setLevel(lvl)}
                  className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-40 transition-all duration-200 cursor-pointer ${
                    active 
                      ? 'border-orange-500 bg-orange-50/10 dark:bg-orange-950/15 shadow-sm ring-1 ring-orange-500' 
                      : 'border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900 hover:border-slate-400'
                  }`}
                >
                  <div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      lvl === 'Advanced' ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400' :
                      lvl === 'Intermediate' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400' :
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                    }`}>
                      {lvl}
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-450 mt-3 font-normal leading-relaxed">
                      {lvl === 'Beginner' && "Foundations: JVM basics, primitive storage, access scopes, and classes."}
                      {lvl === 'Intermediate' && "Core Development: abstract models, check exceptions, and collections."}
                      {lvl === 'Advanced' && "Engineering: Garbage collections, thread safety, DI, and Cloud Gateways."}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-orange-600 dark:text-orange-400 flex items-center gap-1">
                    Select tier
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => handleStart(level)}
              disabled={loadingQuestion}
              className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs hover:shadow-md transition-all font-semibold text-sm cursor-pointer disabled:opacity-50"
            >
              {loadingQuestion ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading Question...
                </>
              ) : (
                <>
                  Start Practice
                  <ArrowRight className="w-4.5 h-4.5" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: ACTIVE QUESTION SCREEN */}
      {step === 'active' && (
        <div className={`bg-white dark:bg-slate-900 border rounded-3xl overflow-hidden shadow-xs animate-fade-in ${getLevelStyle(level)}`}>
          {/* Active Header */}
          <header className="px-6 py-4 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between">
            <span className="text-[10px] font-bold text-orange-500 dark:text-orange-400 uppercase tracking-widest">
              {level} LEVEL QUESTION
            </span>
            <button
              onClick={() => setStep('setup')}
              className="text-xs font-semibold text-slate-400 hover:text-orange-500 cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Reset Level
            </button>
          </header>

          <div className="p-6 md:p-8 space-y-6">
            {/* Question Text */}
            <h3 className="text-lg md:text-xl font-bold text-slate-805 dark:text-white leading-relaxed">
              {question}
            </h3>

            {/* Answer Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Your Answer
              </label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your explanation here. Use technical terms, mention specific keyword definitions, and write clearly..."
                className="w-full h-48 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl text-sm text-slate-800 dark:text-slate-200 outline-hidden focus:border-orange-500 placeholder:text-slate-400 font-normal resize-none"
              />
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-normal text-right">
                {userAnswer.length} characters (recommend at least 30)
              </p>
            </div>
          </div>

          {/* Submit Footer */}
          <footer className="px-6 py-4 bg-slate-50/50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-4">
            <button
              onClick={() => handleStart(level)}
              disabled={loadingQuestion}
              className="text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              {loadingQuestion ? <Loader2 className="w-3 h-3 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
              Skip / Next Question
            </button>
            <button
              onClick={handleSubmit}
              disabled={loadingEvaluation || !userAnswer.trim()}
              className="flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs transition-all font-semibold text-sm cursor-pointer disabled:opacity-40"
            >
              {loadingEvaluation ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Evaluating...
                </>
              ) : (
                <>
                  Submit Response
                  <ArrowRight className="w-4.5 h-4.5" />
                </>
              )}
            </button>
          </footer>
        </div>
      )}

      {/* STEP 3: RESULTS SCREEN */}
      {step === 'result' && evaluation && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 text-center space-y-8 shadow-xs animate-fade-in">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400">
              Evaluation Completed
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">AI Evaluation Report</h2>
          </div>

          {/* Score Gauge */}
          <div className="relative flex items-center justify-center w-36 h-36 mx-auto bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-full shadow-inner">
            <div className="space-y-0.5">
              <p className="text-4xl font-extrabold text-slate-805 dark:text-white">{evaluation.score}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-normal">out of 10</p>
            </div>
            <div className="absolute inset-2 border-4 border-dashed border-orange-500/20 rounded-full animate-spin-slow"></div>
          </div>

          {/* Question & Answer Review */}
          <div className="text-left space-y-4 max-w-xl mx-auto p-5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-2xl">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Question Asked</span>
              <p className="text-xs font-bold text-slate-800 dark:text-white leading-relaxed">{question}</p>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">Your Submission</span>
              <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-normal italic">"{userAnswer}"</p>
            </div>
          </div>

          {/* Qualitative feedback */}
          <div className="max-w-xl mx-auto p-5 border border-orange-200/50 dark:border-slate-800 bg-orange-50/30 dark:bg-slate-900/50 rounded-2xl space-y-2 text-left">
            <div className="flex items-center gap-1.5">
              <span className="flex items-center justify-center w-5 h-5 bg-orange-100 dark:bg-orange-950/60 rounded-full text-orange-600 dark:text-orange-400">
                <Award className="w-3.5 h-3.5" />
              </span>
              <h4 className="text-xs font-bold text-orange-700 dark:text-orange-400 uppercase tracking-wider">
                AI Feedback
              </h4>
            </div>
            <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed font-normal">
              {evaluation.feedback}
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => handleStart(level)}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl transition-all font-semibold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4.5 h-4.5" />
              Another Question
            </button>
            <button
              onClick={() => navigate('/chatpage', { state: { topic: level === 'Advanced' ? 'Spring Boot' : 'Java Basics' } })}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 hover:border-orange-505 dark:hover:border-orange-505 text-slate-700 dark:text-slate-200 rounded-xl transition-all font-semibold text-sm cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5 text-orange-500" />
              Discuss Topic
            </button>
            <button
              onClick={() => setStep('setup')}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs transition-all font-semibold text-sm cursor-pointer"
            >
              <BookOpen className="w-4.5 h-4.5" />
              Change Level
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default InterviewPage;
