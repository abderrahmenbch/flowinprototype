
import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { ArrowUpRight, CheckCircle2, Circle, Mail, Clock, Truck, Package, ShoppingBag } from 'lucide-react';
import { Task, Language, CurrencyDisplay } from '../types';
import { getTranslation } from '../utils/translations';
import { formatCurrency } from '../utils/formatting';
import { motion } from 'framer-motion';

const pipelineData = [
  { name: 'Mon', value: 50000 },
  { name: 'Tue', value: 85000 },
  { name: 'Wed', value: 45000 },
  { name: 'Thu', value: 120000 },
  { name: 'Fri', value: 95000 },
  { name: 'Sat', value: 150000 },
  { name: 'Sun', value: 180000 },
];

const shippingData = [
    { name: 'Delivered', value: 65, color: '#10B981' },
    { name: 'In Transit', value: 25, color: '#60A5FA' },
    { name: 'Returned', value: 10, color: '#F87171' },
];

const getInitialTasks = (lang: Language): Task[] => {
  if (lang === 'fr') {
    return [
      { id: '1', title: 'Préparer Commande #8842 (Oran)', due: 'Aujourd\'hui', completed: false, priority: 'high' },
      { id: '2', title: 'Facture "Cabinet Dr. Benali"', due: 'Aujourd\'hui', completed: false, priority: 'medium' },
      { id: '3', title: 'Appeler Yalidine pour ramassage', due: 'Demain', completed: true, priority: 'high' },
      { id: '4', title: 'Mise à jour du stock', due: 'Demain', completed: false, priority: 'low' },
    ];
  } else if (lang === 'ar') {
    return [
      { id: '1', title: 'تجهيز الطلب #8842 (وهران)', due: 'اليوم', completed: false, priority: 'high' },
      { id: '2', title: 'فاتورة "عيادة د. بن علي"', due: 'اليوم', completed: false, priority: 'medium' },
      { id: '3', title: 'الاتصال بشركة ياليدين للاستلام', due: 'غداً', completed: true, priority: 'high' },
      { id: '4', title: 'تحديث المخزون', due: 'غداً', completed: false, priority: 'low' },
    ];
  }
  return [
    { id: '1', title: 'Prepare Order #8842 (Oran)', due: 'Today', completed: false, priority: 'high' },
    { id: '2', title: 'Invoice "Cabinet Dr. Benali"', due: 'Today', completed: false, priority: 'medium' },
    { id: '3', title: 'Call Yalidine for pickup', due: 'Tomorrow', completed: true, priority: 'high' },
    { id: '4', title: 'Update stock levels', due: 'Tomorrow', completed: false, priority: 'low' },
  ];
};

interface DashboardProps {
  lang: Language;
  currencyDisplay: CurrencyDisplay;
}

export const Dashboard: React.FC<DashboardProps> = ({ lang, currencyDisplay }) => {
  const t = getTranslation(lang);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(getInitialTasks(lang));
  }, [lang]);

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const activeCount = tasks.filter(t => !t.completed).length;

  const totalRevenue = 1850000;
  const pipelineValue = 420000;

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Holographic Welcome */}
      <motion.div 
        className="space-y-1"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-starlight via-white to-nebula-grey">
          {t.commandCenter}
        </h2>
        <p className="text-nebula-grey text-lg">{t.welcome}</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard delay={0.1} hoverEffect>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-nebula-grey text-sm font-medium">{t.totalRevenue}</p>
              <h3 className="text-2xl font-display font-bold mt-1 text-starlight">
                {formatCurrency(totalRevenue, currencyDisplay)}
              </h3>
            </div>
            <div className="bg-neon-flow/10 p-2 rounded-lg">
              <ArrowUpRight className="text-neon-flow w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-neon-flow font-medium">+12%</span>
            <span className="text-slate-500">{t.vsLastMonth}</span>
          </div>
        </GlassCard>

        <GlassCard delay={0.2} hoverEffect>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-nebula-grey text-sm font-medium">{t.activeShipments}</p>
              <h3 className="text-2xl font-display font-bold mt-1 text-starlight">12</h3>
            </div>
            <div className="bg-blue-500/10 p-2 rounded-lg">
              <Truck className="text-blue-400 w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-starlight font-medium">8 {t.inTransit}</span>
            <span className="text-slate-500">• 4 {t.pending}</span>
          </div>
        </GlassCard>

        <GlassCard delay={0.3} hoverEffect>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-nebula-grey text-sm font-medium">{t.dealsWon}</p>
              <h3 className="text-2xl font-display font-bold mt-1 text-starlight">8</h3>
            </div>
            <div className="bg-cyber-peach/10 p-2 rounded-lg">
              <CheckCircle2 className="text-cyber-peach w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-cyber-peach font-medium">65%</span>
            <span className="text-slate-500">{t.winRate}</span>
          </div>
        </GlassCard>

        <GlassCard delay={0.4} hoverEffect>
           <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-nebula-grey text-sm font-medium">{t.pipelineValue}</p>
              <h3 className="text-2xl font-display font-bold mt-1 text-starlight">
                {formatCurrency(pipelineValue, currencyDisplay)}
              </h3>
            </div>
            <div className="bg-purple-500/10 p-2 rounded-lg">
              <Clock className="text-purple-400 w-5 h-5" />
            </div>
          </div>
          <div className="w-full bg-slate-700/50 h-1.5 rounded-full mt-4 overflow-hidden">
            <div className="bg-gradient-to-r from-neon-flow to-cyber-peach h-full w-[70%]"></div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline Pulse Chart (Revenue) */}
        <div className="lg:col-span-2">
          <GlassCard className="h-full min-h-[350px]" delay={0.5}>
            <h3 className="text-lg font-display font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-flow animate-pulse"></span>
              {t.pipelinePulse} (Revenue)
            </h3>
            <div className="h-[300px] w-full" style={{ direction: 'ltr' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={pipelineData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="#94A3B8" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    width={80}
                    tickFormatter={(value) => formatCurrency(value, 'compact').replace(' DA', '')} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '12px', color: '#F1F5F9' }}
                    itemStyle={{ color: '#10B981' }}
                    formatter={(value: number) => [formatCurrency(value, currencyDisplay), 'Revenue']}
                  />
                  <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Logistics Status Widget */}
        <div className="lg:col-span-1">
            <GlassCard className="h-full min-h-[350px] flex flex-col" delay={0.6}>
                <h3 className="text-lg font-display font-bold mb-4">{t.logisticsStatus}</h3>
                <div className="flex-1 flex flex-col justify-center items-center relative">
                     <div className="w-48 h-48 absolute">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={shippingData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {shippingData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="text-center z-10">
                        <span className="text-3xl font-bold text-starlight">90%</span>
                        <p className="text-xs text-nebula-grey">Success Rate</p>
                     </div>
                </div>
                <div className="mt-8 space-y-3">
                    {shippingData.map((item) => (
                        <div key={item.name} className="flex justify-between items-center text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                <span className="text-slate-300">{item.name}</span>
                            </div>
                            <span className="font-bold text-starlight">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Focus List (Tasks) */}
        <GlassCard delay={0.7}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-display font-bold">{t.focusList}</h3>
              <span className="text-xs font-medium text-neon-flow bg-neon-flow/10 px-2 py-1 rounded-full">{activeCount} {t.active}</span>
            </div>
            
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <motion.div 
                  key={task.id} 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + (index * 0.1) }}
                  onClick={() => toggleTask(task.id)}
                  className="group flex items-center gap-3 p-3 rounded-xl hover:bg-slate-700/30 transition-colors border border-transparent hover:border-slate-700/50 cursor-pointer"
                >
                  <button className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-neon-flow border-neon-flow' : 'border-slate-500 group-hover:border-neon-flow'}`}>
                    {task.completed && <CheckCircle2 className="w-3 h-3 text-black" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate transition-all ${task.completed ? 'text-slate-500 line-through' : 'text-starlight'}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-nebula-grey mt-0.5">{task.due}</p>
                  </div>
                  {task.priority === 'high' && !task.completed && <span className="w-1.5 h-1.5 rounded-full bg-cyber-peach"></span>}
                </motion.div>
              ))}
            </div>
        </GlassCard>
        
        {/* Recent Activity */}
        <GlassCard delay={0.8}>
             <h3 className="text-lg font-display font-bold mb-6">{t.recentActivity}</h3>
             <div className="space-y-4">
                {[
                  { icon: Truck, color: 'text-blue-400', bg: 'bg-blue-500/10', text: <>Package <span className="font-mono text-neon-flow">#YAL-8842</span> {t.inTransit}</>, time: `20 mins ${t.ago}` },
                  { icon: ShoppingBag, color: 'text-neon-flow', bg: 'bg-neon-flow/10', text: <>New order from <span className="font-bold">Samir Khelil</span></>, time: `2 hours ${t.ago}` },
                  { icon: CheckCircle2, color: 'text-purple-400', bg: 'bg-purple-500/10', text: <>{t.dealMoved} <span className="text-purple-400">{t.negotiation}</span></>, time: `4 hours ${t.ago}` }
                ].map((activity, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + (i * 0.1) }}
                    className="flex gap-3"
                  >
                    <div className={`${activity.bg} p-2 rounded-lg h-fit`}>
                      <activity.icon className={`w-4 h-4 ${activity.color}`} />
                    </div>
                    <div>
                      <p className="text-sm text-starlight">{activity.text}</p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
        </GlassCard>
      </div>
    </div>
  );
};
