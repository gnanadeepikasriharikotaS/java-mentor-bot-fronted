import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Award, X, Coffee, Map, Code, UserCheck } from 'lucide-react';

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Roadmap', href: '/roadmap', icon: Map },
    { name: 'AI Mentor', href: '/chatpage', icon: MessageSquare },
    { name: 'Code Review', href: '/codereview', icon: Code },
    { name: 'Interview Prep', href: '/interview', icon: UserCheck },
    { name: 'Quiz Practice', href: '/quizpage', icon: Award },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile sidebar overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-sm">
              <Coffee className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-800 dark:text-white">Java Mentor AI</span>
          </div>
          
          {/* Close button for mobile */}
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 rounded-lg lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navigation.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={onClose} // close mobile drawer on click
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-150 group cursor-pointer ${
                  active
                    ? 'bg-orange-50 text-orange-600 dark:bg-orange-950/20 dark:text-orange-400'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors duration-150 ${
                    active
                      ? 'text-orange-500 dark:text-orange-400'
                      : 'text-slate-400 group-hover:text-slate-500 dark:text-slate-500 dark:group-hover:text-slate-400'
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer / Mentor Tip */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xs">
            <h4 className="text-xs font-semibold text-orange-500 dark:text-orange-400 uppercase tracking-wider mb-1">
              Mentor Tip
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
              Always use <strong>ArrayList</strong> by default in Java, unless you explicitly require LinkedList features like fast intermediate deletions.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;