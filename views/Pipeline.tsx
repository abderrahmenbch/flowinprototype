
import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Deal, Language, CurrencyDisplay } from '../types';
import { Plus, AlertCircle, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { getTranslation } from '../utils/translations';
import { Modal } from '../components/ui/Modal';
import { formatCurrency } from '../utils/formatting';

const getInitialDeals = (lang: Language): Deal[] => {
  if (lang === 'fr') {
    return [
      { id: '1', title: 'Refonte Site Web', value: 80000, company: 'Pharmacie El-Chifa', stage: 'lead-in', lastActivity: '2023-11-20' },
      { id: '2', title: 'Réseaux Sociaux T4', value: 45000, company: 'Supérette Meriem', stage: 'contact-made', lastActivity: '2023-11-25' },
      { id: '3', title: 'Système Sécurité', value: 120000, company: 'Bijouterie Royale', stage: 'negotiation', lastActivity: '2023-11-27' },
      { id: '4', title: 'Design Menu', value: 15000, company: 'Restaurant Le Palmier', stage: 'lead-in', lastActivity: '2023-11-10', decay: true },
      { id: '5', title: 'Maintenance IT', value: 30000, company: 'Agence Voyage Ibn Battuta', stage: 'won', lastActivity: '2023-11-26' },
    ];
  } else if (lang === 'ar') {
    return [
      { id: '1', title: 'إعادة تصميم الموقع', value: 80000, company: 'صيدلية الشفاء', stage: 'lead-in', lastActivity: '2023-11-20' },
      { id: '2', title: 'إدارة التواصل الاجتماعي', value: 45000, company: 'سوبيرات مريم', stage: 'contact-made', lastActivity: '2023-11-25' },
      { id: '3', title: 'نظام أمان', value: 120000, company: 'مجوهرات الملكية', stage: 'negotiation', lastActivity: '2023-11-27' },
      { id: '4', title: 'تصميم القائمة', value: 15000, company: 'مطعم النخيل', stage: 'lead-in', lastActivity: '2023-11-10', decay: true },
      { id: '5', title: 'صيانة تقنية', value: 30000, company: 'وكالة سفر ابن بطوطة', stage: 'won', lastActivity: '2023-11-26' },
    ];
  }
  return [
    { id: '1', title: 'Website Redesign', value: 80000, company: 'Pharmacie El-Chifa', stage: 'lead-in', lastActivity: '2023-11-20' },
    { id: '2', title: 'Social Media Q4', value: 45000, company: 'Supérette Meriem', stage: 'contact-made', lastActivity: '2023-11-25' },
    { id: '3', title: 'Security System', value: 120000, company: 'Bijouterie Royale', stage: 'negotiation', lastActivity: '2023-11-27' },
    { id: '4', title: 'Menu Design', value: 15000, company: 'Restaurant Le Palmier', stage: 'lead-in', lastActivity: '2023-11-10', decay: true },
    { id: '5', title: 'IT Maintenance', value: 30000, company: 'Agence Voyage Ibn Battuta', stage: 'won', lastActivity: '2023-11-26' },
  ];
};

interface PipelineProps {
  lang: Language;
  currencyDisplay: CurrencyDisplay;
}

export const Pipeline: React.FC<PipelineProps> = ({ lang, currencyDisplay }) => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const t = getTranslation(lang);
  
  // New Deal Form State
  const [newDeal, setNewDeal] = useState<Partial<Deal>>({
    title: '',
    value: 0,
    company: '',
    stage: 'lead-in'
  });

  useEffect(() => {
    setDeals(getInitialDeals(lang));
  }, [lang]);

  const columns = [
    { id: 'lead-in', label: t.leadIn, color: 'text-blue-400', border: 'border-blue-500/30' },
    { id: 'contact-made', label: t.contactMade, color: 'text-purple-400', border: 'border-purple-500/30' },
    { id: 'negotiation', label: t.negotiation, color: 'text-cyber-peach', border: 'border-orange-500/30' },
    { id: 'won', label: t.won, color: 'text-neon-flow', border: 'border-emerald-500/30' },
  ];
  
  const getColumnTotal = (stage: string) => {
    const total = deals
      .filter(d => d.stage === stage)
      .reduce((sum, d) => sum + d.value, 0);
    return formatCurrency(total, currencyDisplay);
  };

  const handleAddDeal = () => {
    if (!newDeal.title || !newDeal.company) return;
    
    const deal: Deal = {
      id: Math.random().toString(36).substr(2, 9),
      title: newDeal.title || 'Untitled',
      value: Number(newDeal.value) || 0,
      company: newDeal.company || 'Unknown',
      stage: newDeal.stage as any || 'lead-in',
      lastActivity: new Date().toISOString().split('T')[0]
    };
    
    setDeals([...deals, deal]);
    setIsModalOpen(false);
    setNewDeal({ title: '', value: 0, company: '', stage: 'lead-in' });
  };

  const deleteDeal = (id: string) => {
    setDeals(deals.filter(d => d.id !== id));
  };

  const advanceStage = (id: string, currentStage: string) => {
    const stages = ['lead-in', 'contact-made', 'negotiation', 'won'];
    const idx = stages.indexOf(currentStage);
    if (idx < stages.length - 1) {
      const nextStage = stages[idx + 1] as any;
      setDeals(deals.map(d => d.id === id ? { ...d, stage: nextStage } : d));
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-display font-bold text-starlight">{t.pipeline}</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-neon-flow hover:bg-emerald-400 text-black font-bold py-2 px-4 rounded-full flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)]"
        >
          <Plus className="w-5 h-5" />
          <span>{t.newDeal}</span>
        </button>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max h-full px-1">
          {columns.map((col) => (
            <div key={col.id} className="w-80 flex flex-col h-full">
              {/* Column Header */}
              <div className={`flex justify-between items-center mb-4 pb-2 border-b ${col.border}`}>
                <h3 className={`font-display font-bold ${col.color} tracking-wide uppercase text-sm`}>
                  {col.label}
                </h3>
                <span className="text-xs text-nebula-grey font-mono">{getColumnTotal(col.id)}</span>
              </div>

              {/* Column Body */}
              <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                {deals.filter(d => d.stage === col.id).map((deal) => (
                  <motion.div
                    key={deal.id}
                    layoutId={deal.id}
                    whileHover={{ scale: 1.03, y: -4 }}
                    className="relative"
                  >
                    <GlassCard 
                      className={`p-4 group border relative overflow-hidden ${deal.decay ? 'border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.1)]' : 'border-slate-700/50 hover:border-slate-500'}`}
                    >
                      {/* Drag Handle Indicator */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-slate-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      
                      {deal.decay && (
                         <div className="absolute top-2 right-2 text-red-400 animate-pulse" title="Deal Decay: No activity > 7 days">
                           <AlertCircle className="w-4 h-4" />
                         </div>
                      )}

                      <div className="mb-2">
                        <span className="text-xs font-medium text-nebula-grey bg-slate-800/50 px-2 py-0.5 rounded-md border border-slate-700">
                          {deal.company}
                        </span>
                      </div>
                      <h4 className="text-starlight font-bold mb-1">{deal.title}</h4>
                      <p className="text-sm text-nebula-grey mb-3">{formatCurrency(deal.value, currencyDisplay)}</p>
                      
                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-700/30">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {deal.stage !== 'won' && (
                                <button onClick={(e) => { e.stopPropagation(); advanceStage(deal.id, deal.stage); }} className="p-1 hover:bg-neon-flow/20 rounded text-neon-flow" title="Next Stage">
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            )}
                            <button onClick={(e) => { e.stopPropagation(); deleteDeal(deal.id); }} className="p-1 hover:bg-red-500/20 rounded text-red-400" title="Delete">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                        <span className="text-[10px] text-slate-500">
                           {deal.decay ? `7+ days ${t.ago}` : `2 days ${t.ago}`}
                        </span>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
                
                {/* Ghost Card for Add */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-3 border-2 border-dashed border-slate-800 rounded-xl text-slate-600 hover:border-slate-700 hover:text-slate-500 transition-colors flex justify-center items-center"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.newDeal}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-nebula-grey mb-1">{t.company}</label>
            <input 
              type="text" 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight focus:border-neon-flow outline-none"
              placeholder="e.g. Boulangerie Amine"
              value={newDeal.company}
              onChange={(e) => setNewDeal({...newDeal, company: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-nebula-grey mb-1">Title</label>
            <input 
              type="text" 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight focus:border-neon-flow outline-none"
              placeholder="e.g. Website Revamp"
              value={newDeal.title}
              onChange={(e) => setNewDeal({...newDeal, title: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-nebula-grey mb-1">{t.value}</label>
            <input 
              type="number" 
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight focus:border-neon-flow outline-none"
              placeholder="50000"
              value={newDeal.value || ''}
              onChange={(e) => setNewDeal({...newDeal, value: parseInt(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-nebula-grey mb-1">{t.stage}</label>
            <select 
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight focus:border-neon-flow outline-none"
                value={newDeal.stage}
                onChange={(e) => setNewDeal({...newDeal, stage: e.target.value as any})}
            >
                <option value="lead-in">{t.leadIn}</option>
                <option value="contact-made">{t.contactMade}</option>
                <option value="negotiation">{t.negotiation}</option>
                <option value="won">{t.won}</option>
            </select>
          </div>
          <div className="pt-4 flex gap-3">
             <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 rounded-lg border border-slate-700 text-slate-400 hover:bg-slate-800 transition-colors">
               {t.cancel}
             </button>
             <button onClick={handleAddDeal} className="flex-1 py-3 rounded-lg bg-neon-flow text-black font-bold hover:bg-emerald-400 transition-colors">
               {t.save}
             </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
