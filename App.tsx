import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './views/Dashboard';
import { Pipeline } from './views/Pipeline';
import { Inbox } from './views/Inbox';
import { Contacts } from './views/Contacts';
import { Documents } from './views/Documents';
import { Settings } from './views/Settings';
import { Shipping } from './views/Shipping';
import { ViewState, Language, CurrencyDisplay } from './types';
import { Search, Bell, User as UserIcon, Globe, ChevronDown, LogOut, Settings as SettingsIcon, CreditCard, Check } from 'lucide-react';
import { getTranslation } from './utils/translations';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  // State with LocalStorage Persistence
  const [currentView, setCurrentView] = useState<ViewState>(() => {
    const saved = localStorage.getItem('flowin_view');
    return (saved as ViewState) || 'dashboard';
  });

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('flowin_lang');
    return (saved as Language) || 'en';
  });

  const [currencyDisplay, setCurrencyDisplay] = useState<CurrencyDisplay>(() => {
    const saved = localStorage.getItem('flowin_currency');
    return (saved as CurrencyDisplay) || 'full';
  });
  
  // Effects to persist state changes
  useEffect(() => {
    localStorage.setItem('flowin_view', currentView);
  }, [currentView]);

  useEffect(() => {
    localStorage.setItem('flowin_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('flowin_currency', currencyDisplay);
  }, [currencyDisplay]);

  // Dropdown States
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isNotifMenuOpen, setIsNotifMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Mock Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New order from Boulangerie Amine', time: '2 min ago', read: false, type: 'order' },
    { id: '2', text: "Deal 'Pharmacie El-Chifa' moved to Negotiation", time: '1 hour ago', read: false, type: 'deal' },
    { id: '3', text: 'Shipment #YAL-8842 Delivered', time: '3 hours ago', read: true, type: 'shipping' },
  ]);

  const t = getTranslation(language);
  const isRtl = language === 'ar';

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleNotificationClick = (id: number | string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard lang={language} currencyDisplay={currencyDisplay} />;
      case 'shipping': return <Shipping lang={language} currencyDisplay={currencyDisplay} />;
      case 'pipeline': return <Pipeline lang={language} currencyDisplay={currencyDisplay} />;
      case 'inbox': return <Inbox lang={language} />;
      case 'contacts': return <Contacts lang={language} />;
      case 'documents': return <Documents lang={language} />;
      case 'settings': return <Settings lang={language} currencyDisplay={currencyDisplay} setCurrencyDisplay={setCurrencyDisplay} />;
      default: return <Dashboard lang={language} currencyDisplay={currencyDisplay} />;
    }
  };

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  const handleLogout = () => {
    // In a real app, this would clear auth tokens
    if (confirm(t.logOut + '?')) {
      localStorage.removeItem('flowin_view'); // Reset view on logout
      window.location.reload();
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="min-h-screen bg-deep-void text-starlight selection:bg-neon-flow/30">
      {/* Background Gradient Orbs */}
      <div className="fixed top-[-20%] start-[-10%] w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] end-[-5%] w-[400px] h-[400px] bg-emerald-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Global Click Overlay to close dropdowns */}
      {(isLangMenuOpen || isNotifMenuOpen || isUserMenuOpen) && (
        <div 
          className="fixed inset-0 z-30 bg-transparent" 
          onClick={() => {
            setIsLangMenuOpen(false);
            setIsNotifMenuOpen(false);
            setIsUserMenuOpen(false);
          }}
        ></div>
      )}

      <Sidebar currentView={currentView} onChangeView={setCurrentView} lang={language} />

      {/* Main Content Area */}
      {/* Used ms-64 (margin-start) for RTL support instead of ml-64 */}
      <main className="md:ms-64 min-h-screen flex flex-col transition-all duration-300">
        
        {/* Top Bar */}
        <header className="h-20 flex items-center justify-between px-8 py-4 sticky top-0 z-40 bg-deep-void/80 backdrop-blur-md">
          <div className="flex-1 flex justify-center max-w-2xl mx-auto">
             {/* Floating Search Bar */}
             <div className="relative group w-full max-w-md hidden md:block">
               <div className="absolute inset-0 bg-neon-flow/20 blur-md rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
               <div className="relative flex items-center bg-slate-900/60 border border-slate-700/50 rounded-full px-4 py-2.5 shadow-lg group-focus-within:border-neon-flow/50 transition-all">
                 <Search className="w-4 h-4 text-nebula-grey me-3" />
                 <input 
                   type="text" 
                   placeholder={t.searchPlaceholder}
                   className="bg-transparent border-none outline-none text-sm w-full text-starlight placeholder-slate-500"
                 />
                 <div className="flex gap-1">
                   <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">⌘</span>
                   <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">K</span>
                 </div>
               </div>
             </div>
          </div>

          <div className="flex items-center gap-4 ms-4 relative z-40">
            {/* Language Switcher */}
            <div className="relative">
               <button 
                onClick={(e) => { e.stopPropagation(); setIsLangMenuOpen(!isLangMenuOpen); setIsNotifMenuOpen(false); setIsUserMenuOpen(false); }}
                className={`p-2 rounded-full hover:bg-white/5 transition-colors flex items-center gap-1.5 ${isLangMenuOpen ? 'bg-white/5 text-starlight' : 'text-nebula-grey hover:text-starlight'}`}
               >
                 <Globe className="w-5 h-5" />
                 <span className="text-xs font-bold uppercase">{language}</span>
                 <ChevronDown className={`w-3 h-3 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
               </button>
               
               {/* Language Dropdown */}
               {isLangMenuOpen && (
                 <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full end-0 mt-2 w-32 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50"
                 >
                     {['en', 'fr', 'ar'].map((l) => (
                       <button 
                        key={l}
                        onClick={() => handleLanguageChange(l as Language)}
                        className={`w-full text-start px-4 py-3 text-sm hover:bg-white/5 flex items-center gap-2 ${language === l ? 'text-neon-flow font-bold bg-white/5' : 'text-slate-400'}`}
                       >
                         {l === 'en' ? '🇺🇸 English' : l === 'fr' ? '🇫🇷 Français' : '🇩🇿 العربية'}
                       </button>
                     ))}
                 </motion.div>
               )}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsNotifMenuOpen(!isNotifMenuOpen); setIsLangMenuOpen(false); setIsUserMenuOpen(false); }}
                className={`relative p-2 rounded-full hover:bg-white/5 transition-colors ${isNotifMenuOpen ? 'text-starlight bg-white/5' : 'text-nebula-grey hover:text-starlight'}`}
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 end-2.5 w-2 h-2 bg-cyber-peach rounded-full shadow-[0_0_8px_#FB923C] animate-pulse"></span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {isNotifMenuOpen && (
                <motion.div 
                   initial={{ opacity: 0, y: 10, scale: 0.95 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   className="absolute top-full end-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50"
                >
                   <div className="p-3 border-b border-slate-700 flex justify-between items-center bg-slate-900/50">
                     <h3 className="font-bold text-starlight text-sm">{t.notifications}</h3>
                     {unreadCount > 0 && (
                       <button onClick={markAllRead} className="text-[10px] text-neon-flow hover:underline flex items-center gap-1">
                         <Check className="w-3 h-3" /> {t.markAllRead}
                       </button>
                     )}
                   </div>
                   <div className="max-h-64 overflow-y-auto custom-scrollbar">
                     {notifications.length === 0 ? (
                       <div className="p-6 text-center text-slate-500 text-xs">{t.noNotifications}</div>
                     ) : (
                       notifications.map(n => (
                         <div 
                            key={n.id} 
                            onClick={() => handleNotificationClick(n.id)}
                            className={`p-3 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors cursor-pointer flex gap-3 ${n.read ? 'opacity-60' : 'bg-slate-700/10'}`}
                         >
                           <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${n.read ? 'bg-transparent' : 'bg-neon-flow'}`}></div>
                           <div>
                             <p className={`text-xs ${n.read ? 'text-slate-400' : 'text-starlight font-medium'}`}>{n.text}</p>
                             <p className="text-[10px] text-slate-500 mt-1">{n.time}</p>
                           </div>
                         </div>
                       ))
                     )}
                   </div>
                </motion.div>
              )}
            </div>

            <div className="h-8 w-[1px] bg-slate-800"></div>

            {/* User Menu */}
            <div className="relative">
              <button 
                onClick={(e) => { e.stopPropagation(); setIsUserMenuOpen(!isUserMenuOpen); setIsNotifMenuOpen(false); setIsLangMenuOpen(false); }}
                className="flex items-center gap-3 ps-2 pe-1 rounded-full hover:bg-white/5 transition-colors group"
              >
                <div className="text-end hidden sm:block">
                  <p className="text-sm font-medium text-starlight leading-tight group-hover:text-neon-flow transition-colors">Yacine Belkacem</p>
                  <p className="text-[10px] text-nebula-grey">{t.admin}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 border border-slate-500 flex items-center justify-center shadow-lg group-hover:border-neon-flow transition-colors">
                  <UserIcon className="w-5 h-5 text-starlight" />
                </div>
                <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                 <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute top-full end-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50"
                 >
                    <div className="p-4 border-b border-slate-700 bg-slate-900/50">
                      <p className="text-sm font-bold text-starlight">Yacine Belkacem</p>
                      <p className="text-xs text-slate-500 truncate">yacine.dev@example.com</p>
                    </div>
                    <div className="p-1">
                      <button 
                        onClick={() => { setCurrentView('settings'); setIsUserMenuOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <SettingsIcon className="w-4 h-4" />
                        {t.profileSettings}
                      </button>
                      <button 
                        onClick={() => { setCurrentView('settings'); setIsUserMenuOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <Globe className="w-4 h-4" />
                        {t.workspaceSettings}
                      </button>
                      <button 
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors opacity-50 cursor-not-allowed"
                        title="Pro Feature"
                      >
                        <CreditCard className="w-4 h-4" />
                        Billing (Pro)
                      </button>
                    </div>
                    <div className="border-t border-slate-700 p-1">
                      <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        {t.logOut}
                      </button>
                    </div>
                 </motion.div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8 overflow-y-auto custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default App;