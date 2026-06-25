import { useState } from 'react';
import { reviewCode } from '../integration/codeService';
import { 
  Code, 
  Play, 
  Loader2, 
  AlertTriangle, 
  Lightbulb, 
  CheckCircle2, 
  Terminal,
  FileCode,
  Sparkles
} from 'lucide-react';

function CodeReviewPage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('errors');

  // Pre-configured code snippet templates for demonstration
  const presets = [
    {
      name: "String comparison & Swallowing exceptions",
      code: `public class UserManager {\n    public boolean verifyUser(String username, String role) {\n        // Bug: Using reference equality operator '==' for strings\n        if (role == "ADMIN") {\n            return true;\n        }\n        \n        try {\n            int parsedId = Integer.parseInt(username);\n            return parsedId > 100;\n        } catch (NumberFormatException e) {\n            // Bug: Empty catch block, exception swallowed\n        }\n        return false;\n    }\n}`
    },
    {
      name: "Resource leak & Thread spawning",
      code: `import java.io.*;\n\npublic class LogReader {\n    public void readLogFile(String path) {\n        try {\n            // Improvement: Not using try-with-resources\n            BufferedReader br = new BufferedReader(new FileReader(path));\n            System.out.println(br.readLine());\n            \n            // Suggestion: Creating raw manual thread\n            new Thread(() -> {\n                System.out.println("File read triggered successfully.");\n            }).start();\n            \n        } catch (IOException e) {\n            e.printStackTrace();\n        }\n    }\n}`
    },
    {
      name: "Clean code structure",
      code: `import java.util.List;\nimport java.util.ArrayList;\n\npublic class ShoppingCart {\n    // Suggestion: Coding to interface List instead of ArrayList\n    private ArrayList<String> items = new ArrayList<>();\n    \n    public void addItem(String item) {\n        items.add(item);\n    }\n}`
    }
  ];

  const handleReview = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    setResults(null);
    try {
      const data = await reviewCode(code);
      setResults(data);
      // Auto switch tab to first category that has issues
      if (data.errors && data.errors.length > 0) {
        setActiveTab('errors');
      } else if (data.suggestions && data.suggestions.length > 0) {
        setActiveTab('suggestions');
      } else {
        setActiveTab('improvements');
      }
    } catch (err) {
      console.error(err);
      setResults({
        errors: ["Failed to connect to the backend review service. Please verify the backend is running."],
        suggestions: [],
        improvements: []
      });
      setActiveTab('errors');
    } finally {
      setLoading(false);
    }
  };

  const getLineCount = () => {
    return code.split('\n').length || 1;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Page Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400">
          <Code className="w-3.5 h-3.5" />
          Static Analysis
        </div>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">AI Java Code Reviewer</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-normal">
          Paste your Java class or method below. Our analyzer checks for memory leaks, scope modifiers, exception swallowing, reference comparisons, and concurrent thread pools.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Editor & Presets Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-950 shadow-md">
            {/* Editor Header */}
            <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-900 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500 block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500 block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500 block"></span>
                </div>
                <span className="text-xs font-semibold text-slate-500 ml-2 font-mono flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Main.java
                </span>
              </div>
              <button
                onClick={handleReview}
                disabled={loading || !code.trim()}
                className="flex items-center gap-1.5 text-xs font-bold bg-orange-655 hover:bg-orange-500 text-white px-4 py-1.5 rounded-lg shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-40 disabled:hover:shadow-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Review Code
                  </>
                )}
              </button>
            </div>

            {/* Monospace Code Editor Area */}
            <div className="flex font-mono text-sm leading-relaxed p-4 h-[350px]">
              {/* Line Numbers */}
              <div className="text-slate-650 text-right select-none pr-4 border-r border-slate-800/80 mr-4 w-8 font-mono">
                {Array.from({ length: getLineCount() }).map((_, idx) => (
                  <div key={idx} className="h-6">{idx + 1}</div>
                ))}
              </div>

              {/* Text Input */}
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="// Paste your Java code here or select a preset template below..."
                className="flex-1 bg-transparent text-slate-205 border-0 outline-hidden resize-none h-full font-mono focus:ring-0 placeholder:text-slate-700"
              />
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Review Presets & Snippets
            </h4>
            <div className="flex flex-col gap-2">
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCode(preset.code);
                    setResults(null);
                  }}
                  className="flex items-center justify-between p-3 text-left border border-slate-200 dark:border-slate-800/80 hover:border-orange-500 dark:hover:border-orange-500 bg-white dark:bg-slate-900 rounded-xl hover:-translate-y-0.5 transition-all text-xs font-semibold text-slate-750 dark:text-slate-300 group cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-orange-500" />
                    {preset.name}
                  </span>
                  <span className="text-[10px] font-medium text-slate-400 group-hover:text-orange-550 transition-colors">
                    Load Snippet
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-1 space-y-4">
          {!results ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-center h-[460px] flex flex-col justify-center items-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-400">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white">Analysis Results</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto font-normal mt-1 leading-relaxed">
                  Enter some code and click 'Review Code' to inspect diagnostic feedback, optimizations, and refactoring guidelines.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs h-[460px] flex flex-col">
              {/* Tab headers */}
              <div className="flex border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50">
                <button
                  onClick={() => setActiveTab('errors')}
                  className={`flex-1 py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'errors'
                      ? 'border-rose-500 text-rose-650 dark:text-rose-400 bg-rose-50/10'
                      : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-350'
                  }`}
                >
                  Errors
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                    results.errors.length > 0 ? 'bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {results.errors.length}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('suggestions')}
                  className={`flex-1 py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'suggestions'
                      ? 'border-amber-500 text-amber-650 dark:text-amber-400 bg-amber-50/10'
                      : 'border-transparent text-slate-400 hover:text-slate-650 dark:hover:text-slate-350'
                  }`}
                >
                  Suggestions
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                    results.suggestions.length > 0 ? 'bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {results.suggestions.length}
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('improvements')}
                  className={`flex-1 py-3 text-xs font-bold border-b-2 flex items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === 'improvements'
                      ? 'border-blue-500 text-blue-650 dark:text-blue-400 bg-blue-50/10'
                      : 'border-transparent text-slate-400 hover:text-slate-650 dark:hover:text-slate-350'
                  }`}
                >
                  Refactors
                  <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                    results.improvements.length > 0 ? 'bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {results.improvements.length}
                  </span>
                </button>
              </div>

              {/* Tab Content Panels */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                {activeTab === 'errors' && (
                  <div className="space-y-3">
                    {results.errors.length === 0 ? (
                      <div className="text-center py-10 space-y-2">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">No errors detected</p>
                      </div>
                    ) : (
                      results.errors.map((err, idx) => (
                        <div key={idx} className="flex gap-2.5 p-3.5 bg-rose-50/60 dark:bg-rose-950/10 border border-rose-200/50 dark:border-rose-900/30 rounded-xl">
                          <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                          <p className="text-xs text-rose-900 dark:text-rose-350 leading-relaxed font-normal">{err}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'suggestions' && (
                  <div className="space-y-3">
                    {results.suggestions.length === 0 ? (
                      <div className="text-center py-10 space-y-2">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">No suggestions needed</p>
                      </div>
                    ) : (
                      results.suggestions.map((sug, idx) => (
                        <div key={idx} className="flex gap-2.5 p-3.5 bg-amber-50/60 dark:bg-amber-950/10 border border-amber-200/50 dark:border-amber-900/30 rounded-xl">
                          <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0" />
                          <p className="text-xs text-amber-900 dark:text-amber-350 leading-relaxed font-normal">{sug}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'improvements' && (
                  <div className="space-y-3">
                    {results.improvements.length === 0 ? (
                      <div className="text-center py-10 space-y-2">
                        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">No refactoring required</p>
                      </div>
                    ) : (
                      results.improvements.map((imp, idx) => (
                        <div key={idx} className="flex gap-2.5 p-3.5 bg-blue-50/60 dark:bg-blue-950/10 border border-blue-200/50 dark:border-blue-900/30 rounded-xl">
                          <Code className="w-5 h-5 text-blue-500 flex-shrink-0" />
                          <p className="text-xs text-blue-900 dark:text-blue-350 leading-relaxed font-normal">{imp}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CodeReviewPage;
