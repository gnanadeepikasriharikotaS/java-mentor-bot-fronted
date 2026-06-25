import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { generateQuiz } from '../integration/quizService';
import { quizQuestions } from '../data/quizData';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  BookOpen, 
  MessageSquare, 
  HelpCircle,
  Sliders,
  Check,
  Loader2,
  X
} from 'lucide-react';

function QuizPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const loadedRef = useRef(false);
  
  // Setup selectors
  const [selectedTopic, setSelectedTopic] = useState(() => {
    return location.state?.autoStartTopic || 'All Topics';
  });
  const [difficulty, setDifficulty] = useState('Any');
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [loading, setLoading] = useState(false);

  // Quiz active states
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [answersLog, setAnswersLog] = useState([]); // tracks { question, options, selected, correct, explanation }

  const availableTopics = [
    "All Topics",
    "Java Basics",
    "OOP",
    "Collections",
    "Exception Handling",
    "Multithreading",
    "JDBC",
    "Spring Boot",
    "Microservices"
  ];

  const difficulties = ["Any", "Beginner", "Intermediate", "Advanced"];

  // Start the quiz
  const startQuiz = async (topicName, diffLevel) => {
    setLoading(true);
    setQuizFinished(false);
    setIsQuizActive(true);
    setAnswersLog([]);
    setCurrentIndex(0);
    setSelectedOptionIndex(null);
    setIsAnswered(false);
    setScore(0);

    const activeTopic = topicName || selectedTopic;
    const activeDiff = diffLevel || difficulty;

    try {
      const questionsList = await generateQuiz(activeTopic, activeDiff);
      if (questionsList && questionsList.length > 0) {
        setActiveQuestions(questionsList);
      } else {
        throw new Error("No questions returned");
      }
    } catch (err) {
      console.warn("Using fallback local quiz database...", err.message);
      // Fallback to local filtering
      let filtered;
      if (activeTopic === "All Topics") {
        filtered = quizQuestions;
      } else {
        filtered = quizQuestions.filter((q) => q.topic === activeTopic);
      }

      if (activeDiff !== "Any") {
        const difficultyFiltered = filtered.filter(q => q.difficulty === activeDiff);
        if (difficultyFiltered.length > 0) {
          filtered = difficultyFiltered;
        }
      }

      const shuffled = [...filtered].sort(() => 0.5 - Math.random()).slice(0, 5);
      setActiveQuestions(shuffled);
    } finally {
      setLoading(false);
    }
  };

  // Automatically start quiz if navigated from the roadmap page
  useEffect(() => {
    if (loadedRef.current) return;
    if (location.state && location.state.autoStartTopic) {
      loadedRef.current = true;
      const targetTopic = location.state.autoStartTopic;
      setTimeout(() => {
        startQuiz(targetTopic, 'Any');
      }, 0);
      // clear history state to avoid loops on refresh
      window.history.replaceState({}, document.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  const handleOptionClick = (optionIdx) => {
    if (isAnswered) return;
    
    setSelectedOptionIndex(optionIdx);
    setIsAnswered(true);
    
    const currentQuestion = activeQuestions[currentIndex];
    const isCorrect = optionIdx === currentQuestion.answerIndex;
    
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    // Append to detailed review log
    setAnswersLog(prev => [
      ...prev,
      {
        question: currentQuestion.question,
        options: currentQuestion.options,
        selectedOption: optionIdx,
        correctOption: currentQuestion.answerIndex,
        explanation: currentQuestion.explanation,
        isCorrect
      }
    ]);
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionIndex(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
      setIsQuizActive(false);

      // Save score to local storage for Dashboard statistics
      const finalPercentage = Math.round((score / activeQuestions.length) * 100);
      try {
        const savedScores = localStorage.getItem('java_mentor_quiz_scores');
        const scoresArr = savedScores ? JSON.parse(savedScores) : [];
        scoresArr.push(finalPercentage);
        localStorage.setItem('java_mentor_quiz_scores', JSON.stringify(scoresArr));
      } catch (err) {
        console.error("Failed to save quiz score to localStorage:", err);
      }
    }
  };

  const restartQuiz = () => {
    startQuiz(selectedTopic, difficulty);
  };

  const resetSelection = () => {
    setIsQuizActive(false);
    setQuizFinished(false);
    setActiveQuestions([]);
  };

  // Get rank badge based on percentage
  const getBadgeDetails = (percent) => {
    if (percent === 100) return { title: "Java Guru", desc: "Perfect score! You have master-level understanding.", color: "text-amber-600 bg-amber-50 dark:bg-amber-955/20 border-amber-500" };
    if (percent >= 70) return { title: "Java Professional", desc: "Great job! Very strong knowledge of Java concepts.", color: "text-orange-600 bg-orange-50 dark:bg-orange-955/20 border-orange-550" };
    if (percent >= 40) return { title: "Java Explorer", desc: "Solid effort! Keep practicing to refine your syntax knowledge.", color: "text-blue-650 bg-blue-50 dark:bg-blue-955/20 border-blue-500" };
    return { title: "Java Novice", desc: "Keep studying! Try chatting with the AI Mentor to brush up on concepts.", color: "text-slate-500 bg-slate-50 dark:bg-slate-800/20 border-slate-400" };
  };

  // 1. SETUP SELECTION SCREEN
  if (!isQuizActive && !quizFinished) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 mb-2">
            <Award className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Java Skill Quizzes</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto font-normal">
            Configure your focus topic and target difficulty level to test your coding vocabulary, rules, and core architectural concepts.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xs">
          {/* Difficulty Select */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" />
              Select Difficulty
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {difficulties.map((diff) => {
                const active = difficulty === diff;
                return (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    className={`py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-orange-500 border-orange-500 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:border-slate-350'
                    }`}
                  >
                    {diff}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic Select */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-505 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Choose Topic
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {availableTopics.map((topicName) => {
                const active = selectedTopic === topicName;
                return (
                  <button
                    key={topicName}
                    type="button"
                    onClick={() => setSelectedTopic(topicName)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-orange-50/50 border-orange-500 text-orange-655 dark:bg-orange-950/20 dark:text-orange-400 dark:border-orange-500'
                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:border-slate-350'
                    }`}
                  >
                    <span>{topicName}</span>
                    {active && <Check className="w-4 h-4 text-orange-500" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start CTA */}
          <div className="flex justify-center pt-4 border-t border-slate-100 dark:border-slate-850">
            <button
              onClick={() => startQuiz(selectedTopic, difficulty)}
              className="flex items-center gap-1.5 px-8 py-3.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs hover:shadow-md transition-all font-semibold text-sm cursor-pointer"
            >
              Generate Practice Test
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. LOADING STATE SCREEN
  if (loading) {
    return (
      <div className="max-w-md mx-auto text-center space-y-4 py-20 animate-fade-in">
        <Loader2 className="w-10 h-10 animate-spin text-orange-500 mx-auto" />
        <h3 className="font-bold text-slate-800 dark:text-white text-lg">Assembling Quiz Session</h3>
        <p className="text-xs text-slate-450 dark:text-slate-500 font-normal">
          Retrieving standard multiple-choice configurations matching '{selectedTopic}' at level '{difficulty}'...
        </p>
      </div>
    );
  }

  const currentQuestion = activeQuestions[currentIndex];
  const progressPercent = activeQuestions.length > 0 ? ((currentIndex + 1) / activeQuestions.length) * 100 : 0;

  // 3. POST-QUIZ FINISHED & SUMMARY REVIEW SCREEN
  if (quizFinished) {
    const accuracyPercent = Math.round((score / activeQuestions.length) * 100);
    const badge = getBadgeDetails(accuracyPercent);

    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 text-center space-y-6 shadow-xs">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400">
              Quiz Completed
            </span>
            <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white">Your Results</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">
              Focus: <span className="font-semibold text-slate-700 dark:text-slate-205">{selectedTopic}</span> ({difficulty} Difficulty)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center max-w-xl mx-auto">
            {/* Score Ring */}
            <div className="relative flex items-center justify-center w-36 h-36 mx-auto bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-full shadow-inner">
              <div className="space-y-0.5">
                <p className="text-4xl font-extrabold text-slate-800 dark:text-white">{score}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-normal">out of {activeQuestions.length}</p>
              </div>
              <div className="absolute inset-2 border-4 border-dashed border-orange-500/20 rounded-full animate-spin-slow animate-duration-10s"></div>
            </div>

            {/* Badge Details */}
            <div className={`p-5 rounded-2xl border text-left space-y-1.5 ${badge.color}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider">Level Performance</p>
              <h3 className="text-xl font-bold">{badge.title}</h3>
              <p className="text-xs font-normal opacity-90 leading-relaxed">{badge.desc}</p>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4 border-t border-slate-100 dark:border-slate-850">
            <button
              onClick={restartQuiz}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl transition-all font-semibold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4.5 h-4.5" />
              Retake Quiz
            </button>
            <button
              onClick={() => navigate('/chatpage', { state: { topic: selectedTopic === "All Topics" ? "Java Basics" : selectedTopic } })}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 hover:border-orange-500 dark:hover:border-orange-500 text-slate-700 dark:text-slate-200 rounded-xl transition-all font-semibold text-sm cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5 text-orange-500" />
              Discuss Topic
            </button>
            <button
              onClick={resetSelection}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs transition-all font-semibold text-sm cursor-pointer"
            >
              <BookOpen className="w-4.5 h-4.5" />
              Change Config
            </button>
          </div>
        </div>

        {/* Detailed Question Review Summary List */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-850 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-orange-505" />
            Detailed Review Summary
          </h3>
          
          <div className="space-y-4">
            {answersLog.map((log, idx) => (
              <div 
                key={idx} 
                className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 md:p-6 space-y-4 ${
                  log.isCorrect 
                    ? 'border-emerald-200 dark:border-emerald-950 bg-emerald-50/5 dark:bg-emerald-950/5' 
                    : 'border-rose-205 dark:border-rose-950 bg-rose-50/5 dark:bg-rose-950/5'
                }`}
              >
                {/* Question Title & Status */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">
                      QUESTION {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white leading-relaxed">
                      {log.question}
                    </h4>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                    log.isCorrect 
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/35 dark:text-emerald-400' 
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-900/35 dark:text-rose-400'
                  }`}>
                    {log.isCorrect ? 'Correct' : 'Incorrect'}
                  </span>
                </div>

                {/* Option Summary Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850">
                    <span className="text-[9px] font-bold text-slate-400 block mb-1">YOUR ANSWER</span>
                    <span className={`font-semibold ${log.isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-450'}`}>
                      {String.fromCharCode(65 + log.selectedOption)}. {log.options[log.selectedOption]}
                    </span>
                  </div>
                  {!log.isCorrect && (
                    <div className="p-3 rounded-xl bg-emerald-50/30 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/20">
                      <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 block mb-1">CORRECT ANSWER</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {String.fromCharCode(65 + log.correctOption)}. {log.options[log.correctOption]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Explanation */}
                <div className="p-4 bg-orange-50/30 dark:bg-slate-850/50 border border-orange-100 dark:border-slate-800 rounded-xl space-y-1.5">
                  <span className="text-[9px] font-bold text-orange-600 dark:text-orange-400 block">EXPLANATION</span>
                  <p className="text-xs text-slate-655 dark:text-slate-350 leading-relaxed font-normal">
                    {log.explanation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. ACTIVE QUIZ PLAY SCREEN
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs animate-fade-in pb-2 sm:pb-0">
      {/* Quiz Progress Header */}
      <header className="px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold text-orange-500 dark:text-orange-400 uppercase tracking-widest">
            {selectedTopic} Practice ({difficulty})
          </span>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-normal">
            Question <span className="font-bold text-slate-700 dark:text-slate-205">{currentIndex + 1}</span> of {activeQuestions.length}
          </p>
        </div>

        <button
          onClick={resetSelection}
          className="text-xs font-semibold text-slate-400 hover:text-orange-555 dark:text-slate-505 dark:hover:text-orange-400 cursor-pointer flex items-center gap-1"
        >
          <X className="w-3.5 h-3.5" />
          Quit Quiz
        </button>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-slate-105 dark:bg-slate-800">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="p-6 md:p-8 space-y-6">
        {/* Question text */}
        <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white leading-relaxed">
          {currentQuestion?.question}
        </h2>

        {/* Options list */}
        <div className="space-y-3">
          {currentQuestion?.options.map((option, idx) => {
            const isSelected = selectedOptionIndex === idx;
            const isCorrect = idx === currentQuestion.answerIndex;
            
            let btnStyle = "border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 hover:bg-orange-50/10 dark:hover:bg-orange-950/5";
            let stateIcon = null;

            if (isAnswered) {
              if (isCorrect) {
                // Correct answer highlighted green
                btnStyle = "border-emerald-500 bg-emerald-50/45 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-300";
                stateIcon = <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />;
              } else if (isSelected) {
                // Wrong selected answer highlighted red
                btnStyle = "border-rose-500 bg-rose-50/45 dark:bg-rose-950/20 text-rose-900 dark:text-rose-350";
                stateIcon = <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />;
              } else {
                // Non-selected wrong answers are faded
                btnStyle = "border-slate-200 dark:border-slate-850 opacity-55 text-slate-400 dark:text-slate-500";
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleOptionClick(idx)}
                className={`w-full flex items-center justify-between p-4 border rounded-2xl text-left text-sm font-medium transition-all duration-200 outline-hidden ${
                  !isAnswered ? 'cursor-pointer' : ''
                } ${btnStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold border transition-colors ${
                    isAnswered 
                      ? isCorrect 
                        ? 'border-emerald-500 bg-emerald-500 text-white' 
                        : isSelected 
                        ? 'border-rose-500 bg-rose-500 text-white' 
                        : 'border-slate-200 dark:border-slate-800 bg-transparent text-slate-400'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>
                {stateIcon}
              </button>
            );
          })}
        </div>

        {/* Explanation callout */}
        {isAnswered && (
          <div className="p-5 bg-orange-50/50 dark:bg-slate-850/50 border border-orange-200/50 dark:border-slate-800/80 rounded-2xl space-y-2 animate-fade-in">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 bg-orange-100 dark:bg-orange-950/60 rounded-full text-orange-600 dark:text-orange-400">
                <HelpCircle className="w-3.5 h-3.5" />
              </span>
              <h4 className="text-xs font-bold text-orange-700 dark:text-orange-400 uppercase tracking-wider animate-pulse">
                Explanation
              </h4>
            </div>
            <p className="text-xs text-slate-655 dark:text-slate-350 leading-relaxed font-normal">
              {currentQuestion?.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Footer next controls */}
      {isAnswered && (
        <footer className="px-6 py-4 bg-slate-50 dark:bg-slate-905/50 border-t border-slate-200 dark:border-slate-850 flex items-center justify-end">
          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs hover:shadow-md transition-all font-semibold text-sm cursor-pointer"
          >
            {currentIndex + 1 === activeQuestions.length ? 'Finish Quiz' : 'Next Question'}
            <ArrowRight className="w-4.5 h-4.5" />
          </button>
        </footer>
      )}
    </div>
  );
}

export default QuizPage;