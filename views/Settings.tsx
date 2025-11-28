
import React from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Language, CurrencyDisplay } from '../types';
import { getTranslation } from '../utils/translations';
import { User, Lock, Globe, Bell, Wallet } from 'lucide-react';

interface SettingsProps {
    lang: Language;
    currencyDisplay: CurrencyDisplay;
    setCurrencyDisplay: (display: CurrencyDisplay) => void;
}

export const Settings: React.FC<SettingsProps> = ({ lang, currencyDisplay, setCurrencyDisplay }) => {
    const t = getTranslation(lang);

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl font-display font-bold text-starlight">{t.settings}</h2>

            <GlassCard>
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-slate-600 flex items-center justify-center">
                        <User className="w-8 h-8 text-starlight" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-starlight">Yacine Belkacem</h3>
                        <p className="text-slate-500">yacine.dev@example.com</p>
                    </div>
                    <button className="ms-auto bg-slate-800 hover:bg-slate-700 text-sm px-4 py-2 rounded-lg text-starlight transition-colors">
                        {t.edit}
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Workspace Settings */}
                    <div className="flex items-start justify-between">
                         <div className="flex items-start gap-3">
                             <div className="p-2 bg-slate-800 rounded-lg text-slate-400"><Globe className="w-5 h-5" /></div>
                             <div>
                                 <p className="font-medium text-starlight">{t.workspaceSettings}</p>
                                 <p className="text-xs text-slate-500 mb-2">Language, Timezone</p>
                             </div>
                         </div>
                         <button className="text-sm text-neon-flow hover:underline">{t.edit}</button>
                    </div>

                    {/* Currency Display Setting */}
                    <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-slate-800 rounded-lg text-slate-400"><Wallet className="w-5 h-5" /></div>
                             <div>
                                 <p className="font-medium text-starlight">{t.currencyDisplay}</p>
                                 <p className="text-xs text-slate-500">{currencyDisplay === 'full' ? t.fullFormat : t.compactFormat}</p>
                             </div>
                         </div>
                         <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                            <button 
                                onClick={() => setCurrencyDisplay('full')}
                                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${currencyDisplay === 'full' ? 'bg-slate-700 text-starlight shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                10 000
                            </button>
                            <button 
                                onClick={() => setCurrencyDisplay('compact')}
                                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${currencyDisplay === 'compact' ? 'bg-slate-700 text-starlight shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                            >
                                10k
                            </button>
                         </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-slate-800 rounded-lg text-slate-400"><Bell className="w-5 h-5" /></div>
                             <div>
                                 <p className="font-medium text-starlight">{t.notifications}</p>
                                 <p className="text-xs text-slate-500">Email digests, Push notifications</p>
                             </div>
                         </div>
                         <div className="w-10 h-5 bg-neon-flow rounded-full relative cursor-pointer">
                             <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                         </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                         <div className="flex items-center gap-3">
                             <div className="p-2 bg-slate-800 rounded-lg text-slate-400"><Lock className="w-5 h-5" /></div>
                             <div>
                                 <p className="font-medium text-starlight">Password & Security</p>
                                 <p className="text-xs text-slate-500">2FA, Password change</p>
                             </div>
                         </div>
                         <button className="text-sm text-slate-400 hover:text-white">Update</button>
                    </div>
                </div>
            </GlassCard>

            <div className="flex justify-end gap-4">
                <button className="px-6 py-2 rounded-lg text-slate-400 hover:text-white transition-colors">{t.cancel}</button>
                <button className="px-6 py-2 rounded-lg bg-neon-flow text-black font-bold hover:bg-emerald-400 transition-colors">{t.saveChanges}</button>
            </div>
        </div>
    );
};