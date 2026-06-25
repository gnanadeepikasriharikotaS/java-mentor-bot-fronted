import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { roadmapTopics } from '../data/roadmapData';
import { 
  CheckCircle2, 
  Circle, 
  Map, 
  MessageSquare, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  Bookmark
} from 'lucide-react';

function RoadmapPage() {
  const navigate = useNavigate();
  
  // Track completed topics
  const [completedTopics, setCompletedTopics] = useState(() => {
    const saved = localStorage.getItem('java_mentor_completed_topics');
    return saved ? JSON.parse(saved) : [];
  });

  // Track expanded cards
  const [expandedTopic, setExpandedTopic] = useState(null);

  // Sync completed topics to localStorage
  useEffect(() => {
    localStorage.setItem('java_mentor_completed_topics', JSON.stringify(completedTopics));
  }, [completedTopics]);

  const toggleTopicCompletion = (topicTitle) => {
    setCompletedTopics(prev => {
      if (prev.includes(topicTitle)) {
        return prev.filter(t => t !== topicTitle);
      } else {
        return [...prev, topicTitle];
      }
    });
  };

  const isCompleted = (topicTitle) => completedTopics.includes(topicTitle);
  const progressPercent = Math.round((completedTopics.length / roadmapTopics.length) * 100);

  // Helper styles for difficulty
  const getDifficultyBadge = (difficulty) => {
    if (difficulty.includes('Advanced')) {
      return 'bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-455 border-rose-200 dark:border-rose-900/50';
    }
    if (difficulty.includes('Intermediate')) {
      return 'bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border-amber-205 dark:border-amber-900/50';
    }
    return 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400">
            <Map className="w-3.5 h-3.5" />
            Learning Journey
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">Java Mastery Roadmap</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg font-normal">
            Track your progress across these six foundational steps to become a certified Spring Boot & Microservices engineer.
          </p>
        </div>

        {/* Progress Display */}
        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl md:w-72 flex flex-col justify-center space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Overall Progress</span>
            <span className="text-sm font-extrabold text-orange-600 dark:text-orange-450">{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center font-normal">
            {completedTopics.length} of {roadmapTopics.length} modules completed
          </p>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-8">
        {roadmapTopics.map((topic, index) => {
          const completed = isCompleted(topic.title);
          const expanded = expandedTopic === topic.id;
          
          return (
            <div key={topic.id} className="relative group">
              {/* Step indicator node on timeline */}
              <div 
                onClick={() => toggleTopicCompletion(topic.title)}
                className={`absolute -left-[35px] md:-left-[51px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full border-2 cursor-pointer transition-all duration-200 ${
                  completed 
                    ? 'bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-500/25 scale-110' 
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-400 group-hover:border-orange-500 group-hover:text-orange-500'
                }`}
              >
                {completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
              </div>

              {/* Step Card */}
              <div className={`bg-white dark:bg-slate-900 border rounded-3xl overflow-hidden transition-all duration-300 ${
                completed 
                  ? 'border-slate-200 dark:border-slate-850 shadow-xs' 
                  : 'border-slate-200 dark:border-slate-800/80 hover:shadow-md'
              }`}>
                {/* Header Banner for Card */}
                <div className="p-5 md:p-6 flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        Step {index + 1}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${getDifficultyBadge(topic.difficulty)}`}>
                        {topic.difficulty}
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold transition-colors ${
                      completed ? 'text-slate-500 dark:text-slate-400 line-through decoration-slate-300 dark:decoration-slate-700' : 'text-slate-800 dark:text-white'
                    }`}>
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed font-normal">
                      {topic.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setExpandedTopic(expanded ? null : topic.id)}
                    className="p-1.5 rounded-lg border border-slate-100 dark:border-slate-800 text-slate-400 hover:text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
                  >
                    {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>

                {/* Expanded Details section */}
                {expanded && (
                  <div className="px-5 pb-5 md:px-6 md:pb-6 border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50 pt-5 space-y-5 animate-fade-in">
                    {/* Checklist */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                        <Bookmark className="w-3.5 h-3.5" />
                        Syllabus Checklist
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        {topic.subtopics.map((sub, idx) => (
                          <div 
                            key={idx} 
                            className="flex items-center gap-2.5 p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-xs text-slate-700 dark:text-slate-300 font-medium"
                          >
                            <span className="flex items-center justify-center w-5 h-5 rounded bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 text-[10px] font-bold">
                              {idx + 1}
                            </span>
                            <span>{sub}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Panel */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleTopicCompletion(topic.title)}
                          className={`text-xs font-semibold px-4 py-2 border rounded-xl transition-all cursor-pointer ${
                            completed 
                              ? 'bg-slate-100 dark:bg-slate-800 border-transparent text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-orange-500 dark:hover:border-orange-550'
                          }`}
                        >
                          {completed ? 'Mark as Incomplete' : 'Mark as Completed'}
                        </button>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => navigate('/chatpage', { state: { topic: topic.title } })}
                          className="flex items-center gap-1.5 text-xs font-semibold px-4.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 text-slate-700 dark:text-slate-200 rounded-xl transition-all cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4 text-orange-500" />
                          Ask AI Mentor
                        </button>
                        <button
                          onClick={() => navigate('/quizpage', { state: { autoStartTopic: topic.title } })}
                          className="flex items-center gap-1.5 text-xs font-semibold px-4.5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs transition-all cursor-pointer"
                        >
                          <Award className="w-4 h-4" />
                          Take Quiz
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RoadmapPage;
