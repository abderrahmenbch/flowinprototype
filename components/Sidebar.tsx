
import React from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  KanbanSquare, 
  Users, 
  FileText, 
  Settings, 
  Hexagon,
  LogOut,
  Package
} from 'lucide-react';
import { ViewState, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { motion } from 'framer-motion';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  lang: Language;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, lang }) => {
  const t = getTranslation(lang);
  
  const navItems: { id: ViewState; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'shipping', label: t.shipping, icon: Package },
    { id: 'inbox', label: t.inbox, icon: Inbox },
    { id: 'pipeline', label: t.pipeline, icon: KanbanSquare },
    { id: 'contacts', label: t.contacts, icon: Users },
    { id: 'documents', label: t.documents, icon: FileText },
    { id: 'settings', label: t.settings, icon: Settings },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen fixed start-0 top-0 bg-slate-900/20 backdrop-blur-xl border-e border-slate-800 z-50">
        <div 
          className="p-8 flex items-center gap-3 cursor-pointer group"
          onClick={() => window.location.reload()}
          title="Refresh Application"
        >
          <motion.div 
            className="relative w-10 h-10 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-neon-flow blur-xl opacity-50 rounded-full group-hover:opacity-75 transition-opacity"></div>
            
            {/* Logo Icon */}
            <Hexagon className="relative w-10 h-10 text-neon-flow fill-neon-flow/10" strokeWidth={1.5} />
          </motion.div>
          <h1 className="text-2xl font-display font-bold tracking-tight text-white group-hover:text-neon-flow transition-colors">
            Flow<span className="text-neon-flow group-hover:text-white transition-colors">in</span>
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className={`
                  relative w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-colors duration-200 group z-10
                  ${isActive ? 'text-neon-flow' : 'text-nebula-grey hover:text-starlight'}
                `}
              >
                {/* Active Background Animation */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-neon-flow/10 border border-neon-flow/20 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.1)] -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <item.icon 
                  className={`w-5 h-5 transition-colors ${isActive ? 'text-neon-flow' : 'text-nebula-grey group-hover:text-starlight'}`} 
                />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6">
          <button 
            className="flex items-center gap-3 text-nebula-grey hover:text-red-400 transition-colors px-4 py-2 w-full rounded-lg hover:bg-white/5"
            onClick={() => { if(confirm('Logout?')) window.location.reload(); }}
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">{t.logOut}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Dock */}
      <nav className="md:hidden fixed bottom-0 w-full bg-[#0B0E14]/90 backdrop-blur-xl border-t border-slate-800 z-50 flex justify-around p-4 safe-area-pb">
        {navItems.slice(0, 5).map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`relative flex flex-col items-center gap-1 ${currentView === item.id ? 'text-neon-flow' : 'text-nebula-grey'}`}
          >
            {currentView === item.id && (
               <motion.div 
                 layoutId="activeMobileTab"
                 className="absolute -top-4 w-8 h-1 bg-neon-flow rounded-full shadow-[0_0_10px_#10B981]"
               />
            )}
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};
