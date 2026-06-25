import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  GitBranch, 
  Boxes, 
  Database,
  Zap, 
  Server,
  ChevronRight, 
  MessageSquareCode, 
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Map
} from 'lucide-react';

function Dashboard() {
  const navigate = useNavigate();

  // Load state from localStorage
  const [completedTopics] = useState(() => {
    const completed = localStorage.getItem('java_mentor_completed_topics');
    return completed ? JSON.parse(completed) : [];
  });
  const [quizScores] = useState(() => {
    const scores = localStorage.getItem('java_mentor_quiz_scores');
    return scores ? JSON.parse(scores) : [];
  });

  const topics = [
    {
      id: 'basics',
      name: 'Java Basics',
      description: 'Master variables, primitive data types, control flow, loops, and core syntax structure.',
      level: 'Beginner',
      gradient: 'from-amber-500 to-orange-500',
      icon: BookOpen
    },
    {
      id: 'oop',
      name: 'OOP',
      description: 'Deep dive into Polymorphism, Inheritance, Encapsulation, and Abstraction principles.',
      level: 'Intermediate',
      gradient: 'from-orange-500 to-red-500',
      icon: GitBranch
    },
    {
      id: 'collections',
      name: 'Collections',
      description: 'Learn the List, Set, and Map interfaces along with ArrayList, HashSet, and HashMap.',
      level: 'Intermediate',
      gradient: 'from-red-500 to-pink-500',
      icon: Boxes
    },
    {
      id: 'jdbc',
      name: 'JDBC',
      description: 'Configure standard drivers, connections, execute SQL Statements and work with ResultSets.',
      level: 'Intermediate',
      gradient: 'from-purple-500 to-indigo-500',
      icon: Database
    },
    {
      id: 'springboot',
      name: 'Spring Boot',
      description: 'Build REST APIs, configure dependency injection, components, and Spring Boot starters.',
      level: 'Advanced',
      gradient: 'from-blue-500 to-teal-500',
      icon: Zap
    },
    {
      id: 'microservices',
      name: 'Microservices',
      description: 'Scale systems using Service Discovery (Eureka), API Gateways, configuration centers, and Feign Clients.',
      level: 'Advanced',
      gradient: 'from-emerald-500 to-teal-600',
      icon: Server
    }
  ];

  const handleTopicSelect = (topicName) => {
    navigate('/chatpage', { state: { topic: topicName } });
  };

  // Calculations for stats
  const completedCount = completedTopics.length;
  const totalTopics = topics.length;
  
  // Calculate average quiz score
  const quizAvg = quizScores.length > 0 
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : null;

  // Identify recommended next topic
  const recommendedNext = topics.find(topic => !completedTopics.includes(topic.name));

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 to-amber-500 text-white p-6 md:p-8 shadow-md glow-orange">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute left-1/3 bottom-0 w-48 h-48 bg-amber-600/20 rounded-full blur-xl pointer-events-none"></div>
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-yellow-200" /> Powered by AI Mentor
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Welcome to Java Mentor AI
          </h1>
          <p className="text-base text-orange-50 font-normal leading-relaxed font-sans">
            Enhance your Java expertise today! Chat with our interactive AI Mentor to clear up complex concepts, run code reviews, prepare for interviews, or test your skills in the Quiz module.
          </p>
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
            <div>
              <p className="text-2xl font-bold">{totalTopics}</p>
              <p className="text-xs text-orange-100 font-normal font-sans">Core Modules</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{completedCount}</p>
              <p className="text-xs text-orange-100 font-normal font-sans">Completed</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{quizAvg !== null ? `${quizAvg}%` : '0%'}</p>
              <p className="text-xs text-orange-100 font-normal font-sans">Quiz Average</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Recommendation Panel */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-600 dark:text-orange-400 flex-shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-850 dark:text-white">
              {recommendedNext 
                ? `Recommended Next: ${recommendedNext.name}`
                : "Roadmap Completed! 🎉"
              }
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-normal leading-relaxed">
              {recommendedNext
                ? `Based on your timeline, we recommend studying ${recommendedNext.name} next.`
                : "You have completed all Java roadmap topics! Challenge yourself with quiz assessments."
              }
            </p>
          </div>
        </div>
        {recommendedNext ? (
          <button
            onClick={() => handleTopicSelect(recommendedNext.name)}
            className="flex items-center gap-1.5 px-4.5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs hover:shadow-md transition-all font-semibold text-xs cursor-pointer"
          >
            Study Topic
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => navigate('/quizpage')}
            className="flex items-center gap-1.5 px-4.5 py-2.5 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs hover:shadow-md transition-all font-semibold text-xs cursor-pointer"
          >
            Go to Quiz
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </section>

      {/* Learning Topics Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-850 dark:text-white">
            Java Modules
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-normal">
            Choose a module to chat with the AI Mentor or study specific sub-topics.
          </p>
        </div>
        
        {/* View Roadmap button */}
        <button
          onClick={() => navigate('/roadmap')}
          className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 text-slate-700 dark:text-slate-200 rounded-xl shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-sm font-semibold cursor-pointer"
        >
          <Map className="w-4 h-4 text-orange-500" />
          View Roadmap
          <ChevronRight className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => {
          const Icon = topic.icon;
          const completed = completedTopics.includes(topic.name);
          const progress = completed ? 100 : (recommendedNext?.name === topic.name ? 15 : 0);
          
          return (
            <div
              key={topic.id}
              onClick={() => handleTopicSelect(topic.name)}
              className="group relative flex flex-col justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-5 hover:-translate-y-1.5 hover:shadow-lg hover:border-orange-300 dark:hover:border-orange-950 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Decorative top colored line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${topic.gradient}`} />
              
              <div>
                {/* Header Icon + Level Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${topic.gradient} text-white shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex items-center gap-1.5">
                    {completed && (
                      <span className="w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center" title="Completed">
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                    )}
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                      topic.level === 'Beginner' 
                        ? 'bg-green-50/50 text-green-600 border-green-200 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/50' 
                        : topic.level === 'Intermediate'
                        ? 'bg-amber-50/50 text-amber-600 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/50'
                        : 'bg-rose-50/50 text-rose-600 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/50'
                    }`}>
                      {topic.level}
                    </span>
                  </div>
                </div>

                {/* Topic Title & Description */}
                <h3 className="text-lg font-bold text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors duration-250 mb-2">
                  {topic.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal mb-4">
                  {topic.description}
                </p>
              </div>

              {/* Progress bar and button */}
              <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800/50">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 dark:text-slate-500 font-normal">Syllabus Progress</span>
                    <span className="font-semibold text-slate-600 dark:text-slate-300">{progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${topic.gradient}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-orange-500 dark:text-orange-400 font-semibold group-hover:translate-x-1 transition-transform duration-200">
                  <span className="flex items-center gap-1">
                    <MessageSquareCode className="w-4 h-4" /> Start AI Chat
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;