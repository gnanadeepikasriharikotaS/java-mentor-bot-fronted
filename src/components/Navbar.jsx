import { useTheme } from '../context/ThemeContext';
import { Coffee, Sun, Moon, Menu } from 'lucide-react';

function Navbar({ onToggleSidebar }) {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between w-full h-16 px-4 bg-white/80 border-b border-slate-200 dark:border-slate-800 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Button */}
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-500 rounded-lg lg:hidden hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 focus:outline-none cursor-pointer"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/20">
            <Coffee className="w-5 h-5 animate-pulse" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">
            Java<span className="text-orange-500">Mentor</span> <span className="text-xs font-semibold bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-full uppercase ml-1">AI</span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2.5 text-slate-500 dark:text-slate-400 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 focus:outline-none cursor-pointer"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-amber-400" />
          ) : (
            <Moon className="w-5 h-5 text-slate-600" />
          )}
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-semibold text-sm shadow-sm">
            JD
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">Java Student</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-normal">Level 1</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;