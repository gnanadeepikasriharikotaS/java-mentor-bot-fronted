import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { askMentor } from '../integration/mentorService';
import { Send, RefreshCw, Bot, User } from 'lucide-react';

function ChatPage() {
  const location = useLocation();
  const selectedTopic = location.state?.topic || 'Java Basics';
  
  // Initial welcome message based on selected topic
  const getWelcomeMessage = (topic) => {
    switch (topic) {
      case 'OOP':
        return "Hi there! I'm your AI Java Mentor. Today, let's explore **Object-Oriented Programming (OOP)**. We can cover inheritance, polymorphism, encapsulation, or abstraction. What would you like to start with?";
      case 'Collections':
        return "Hello! Ready to dive into the **Java Collections Framework**? Ask me about Lists, Sets, Maps, ArrayLists vs LinkedLists, or HashMaps!";
      case 'Exception Handling':
        return "Hi! Let's master **Exception Handling** in Java. We can talk about checked vs unchecked exceptions, try-catch-finally, or throw vs throws. Ask away!";
      case 'Multithreading':
        return "Welcome! Let's conquer Java **Multithreading & Concurrency**. We can discuss the Thread lifecycle, Runnable interface, synchronization, or volatile variables.";
      case 'Spring Boot':
        return "Hey there! Ready to build web services? Let's discuss **Spring Boot**. Ask me about REST Controllers, Dependency Injection, JPA Repositories, or configurations!";
      case 'Java Basics':
      default:
        return "Hello! I'm your AI Java Mentor. Let's discuss **Java Basics**! Feel free to ask about JVM vs JDK, primitive data types, variables, control flow, or loops.";
    }
  };

  const [prevTopic, setPrevTopic] = useState(selectedTopic);
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: getWelcomeMessage(selectedTopic),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  const messagesEndRef = useRef(null);

  // If the topic changes during navigation, reset the message history without useEffect cascade
  if (selectedTopic !== prevTopic) {
    setPrevTopic(selectedTopic);
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: getWelcomeMessage(selectedTopic),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }

  // Reset chat / initialize chat with welcome message manually
  const initChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: getWelcomeMessage(selectedTopic),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessageText = input.trim();
    setInput('');
    
    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const response = await askMentor(userMessageText, selectedTopic);
      const botMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: response.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Failed to query mentor:", error);
      const errorMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: "I encountered a minor network error connecting to my database. Please check your network connection and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Simple formatter to convert markdown bold/bullet indicators in responses to HTML tags
  const renderMessageText = (text) => {
    return text.split('\n').map((line, lineIdx) => {
      let content = line;
      
      // Bold text formatting **text**
      const boldRegex = /\*\*(.*?)\*\*/g;
      content = content.replace(boldRegex, '<strong>$1</strong>');

      // Code backticks `code`
      const codeRegex = /`(.*?)`/g;
      content = content.replace(codeRegex, '<code class="bg-slate-100 dark:bg-slate-800 text-orange-600 dark:text-orange-400 px-1.5 py-0.5 rounded font-mono text-xs">$1</code>');

      // Bullet points
      if (line.trim().startsWith('- ')) {
        const itemContent = content.trim().substring(2);
        return (
          <li key={lineIdx} className="ml-4 list-disc text-sm py-0.5" dangerouslySetInnerHTML={{ __html: itemContent }} />
        );
      }
      
      if (line.trim() === '') {
        return <div key={lineIdx} className="h-2" />;
      }

      return (
        <p key={lineIdx} className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: content }} />
      );
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] min-h-[500px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs">
      
      {/* Chat Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-slate-800 dark:text-white text-base">Java AI Mentor</h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Online
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active Topic: <span className="font-semibold text-orange-500">{selectedTopic}</span>
            </p>
          </div>
        </div>

        <button
          onClick={initChat}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-200 cursor-pointer"
          title="Reset conversation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Reset Chat
        </button>
      </header>

      {/* Message List Area */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-50/30 dark:bg-slate-950/20">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              {/* Avatar Icon */}
              <div className={`flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg text-white shadow-xs ${
                isBot 
                  ? 'bg-gradient-to-tr from-slate-600 to-slate-800' 
                  : 'bg-gradient-to-tr from-orange-500 to-amber-600'
              }`}>
                {isBot ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
              </div>

              {/* Chat Bubble content */}
              <div className="space-y-1">
                <div className={`p-4 rounded-2xl shadow-xs transition-colors duration-250 ${
                  isBot 
                    ? 'bg-white dark:bg-slate-850 text-slate-800 dark:text-slate-100 border border-slate-200/60 dark:border-slate-800/80 rounded-tl-xs' 
                    : 'bg-gradient-to-r from-orange-600 to-amber-500 text-white rounded-tr-xs'
                }`}>
                  <div className="space-y-1.5">
                    {isBot ? renderMessageText(msg.text) : <p className="text-sm font-normal leading-relaxed">{msg.text}</p>}
                  </div>
                </div>
                
                {/* Time Indicator */}
                <p className={`text-[10px] text-slate-400 dark:text-slate-500 ${isBot ? 'text-left' : 'text-right'}`}>
                  {msg.timestamp}
                </p>
              </div>
            </div>
          );
        })}

        {/* Loading Bouncing Indicator */}
        {loading && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-slate-600 to-slate-800 text-white shadow-xs">
              <Bot className="w-4.5 h-4.5" />
            </div>
            <div className="flex items-center bg-white dark:bg-slate-850 text-slate-800 dark:text-slate-100 border border-slate-200/60 dark:border-slate-800/80 p-4 rounded-2xl rounded-tl-xs shadow-xs">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce-slow" />
                <span className="w-2.5 h-2.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce-slow [animation-delay:0.2s]" />
                <span className="w-2.5 h-2.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce-slow [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Message Form */}
      <form onSubmit={handleSend} className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500 transition-all duration-200">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={`Ask a question about ${selectedTopic}...`}
            className="flex-1 max-h-24 min-h-[40px] px-3 py-2 text-sm bg-transparent border-0 outline-hidden resize-none text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-0 focus:outline-hidden"
            rows={1}
          />
          
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white rounded-xl shadow-xs transition-all duration-200 disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
            aria-label="Send Message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 text-center">
          Tip: Press Enter to send, Shift+Enter for a new line. You can ask about JVM, Polymorphism, ArrayLists, Exceptions, Threads, or REST APIs.
        </p>
      </form>
      
    </div>
  );
}

export default ChatPage;