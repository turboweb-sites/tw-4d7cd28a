import { Bell, Search, User, Sparkles } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="h-16 border-b border-slate-800/60 flex items-center justify-between px-6 bg-[#0c1222]/80 backdrop-blur-sm sticky top-0 z-30">
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-2">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search materials, projects..."
            className="bg-transparent text-sm text-white placeholder-slate-500 outline-none w-48"
          />
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-600/20 to-emerald-600/20 border border-blue-500/30">
          <Sparkles size={14} className="text-emerald-400" />
          <span className="text-xs font-medium text-emerald-400">AI Active</span>
        </div>

        <button className="relative p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
          <Bell size={20} className="text-slate-400" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500"></span>
        </button>

        <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-800/50 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
        </button>
      </div>
    </header>
  );
}