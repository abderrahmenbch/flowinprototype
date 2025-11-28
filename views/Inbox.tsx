
import React, { useState, useEffect } from 'react';
import { Message, Language, SmartReplyLanguage } from '../types';
import { Search, PenSquare, Star, Reply, MoreVertical, Paperclip, Smile, Trash2, Zap, MessageSquare, AlertCircle } from 'lucide-react';
import { getTranslation } from '../utils/translations';
import { Modal } from '../components/ui/Modal';
import { getMessagePriority, getSmartSuggestions, FAQ_RESPONSES } from '../utils/aiHelpers';
import { motion, AnimatePresence } from 'framer-motion';

const getMockMessages = (lang: Language): Message[] => {
  const greeting = lang === 'ar' ? 'Salam' : lang === 'fr' ? 'Bonjour' : 'Hello';
  const thanks = lang === 'ar' ? 'Tanemmirt' : lang === 'fr' ? 'Merci' : 'Thanks';
  
  if (lang === 'fr') {
      const rawMessages: Partial<Message>[] = [
        { id: '1', sender: 'Boulangerie Amine', subject: 'Problème URGENT Commande', preview: `Bonjour Yacine, il y a une erreur...`, time: '10:42', unread: true, folder: 'inbox', body: `Bonjour Yacine,\n\nIl y a une erreur urgente sur la dernière livraison. Les boîtes sont déchirées. Il faut régler ça maintenant ou on annule.\n\nMerci,\nAmine` },
        { id: '2', sender: 'Dr. Sarah Benali', subject: 'Rendez-vous Site Web', preview: 'Je suis disponible mardi...', time: 'Hier', unread: false, folder: 'inbox', body: "Bonjour,\n\nJe suis disponible mardi prochain pour discuter de la mise à jour du site web de la clinique.\n\nCordialement,\nDr. Benali" },
        { id: '3', sender: 'Agence Voyage Ibn Battuta', subject: 'Question tarifs livraison', preview: 'Combien pour Oran ?', time: '24 Nov', unread: false, folder: 'inbox', body: "Salam,\n\nCombien coûte la livraison pour Oran centre ? Est-ce que c'est gratuit au dessus de 50 articles ?\n\nCordialement." },
        { id: '4', sender: 'Me. Mansouri', subject: 'Logo Cabinet', preview: 'Quelques retours sur le design...', time: '20 Nov', unread: true, folder: 'inbox', body: "Bonjour,\n\nJ'aime beaucoup la proposition 2. Pouvez-vous juste agrandir la police ?" },
      ];
      return rawMessages.map(m => ({ ...m, priority: getMessagePriority(m.subject + ' ' + m.body) })) as Message[];
  } else if (lang === 'ar') {
       const rawMessages: Partial<Message>[] = [
        { id: '1', sender: 'حلويات أمين', subject: 'مشكلة عاجلة في الطلبية', preview: `سلام ياسين، هناك خطأ...`, time: '10:42', unread: true, folder: 'inbox', body: `سلام ياسين،\n\nهناك خطأ عاجل في التسليم الأخير. العلب ممزقة. يجب حل هذه المشكلة الآن أو سنقوم بإلغاء الطلب.\n\nشكراً،\nأمين` },
        { id: '2', sender: 'د. سارة بن علي', subject: 'موعد الموقع الإلكتروني', preview: 'أنا متاحة يوم الثلاثاء...', time: 'أمس', unread: false, folder: 'inbox', body: "السلام عليكم،\n\nأنا متاحة يوم الثلاثاء القادم لمناقشة تحديث الموقع الإلكتروني للعيادة.\n\nتحياتي،\nد. بن علي" },
        { id: '3', sender: 'وكالة سفر ابن بطوطة', subject: 'استفسار عن أسعار التوصيل', preview: 'كم السعر لوهران ؟', time: '24 نوفمبر', unread: false, folder: 'inbox', body: "سلام،\n\nكم تكلفة التوصيل لوسط وهران؟ وهل هو مجاني عند طلب أكثر من 50 قطعة؟\n\nشكراً." },
        { id: '4', sender: 'الأستاذة منصوري', subject: 'شعار المكتب', preview: 'بعض الملاحظات على التصميم...', time: '20 نوفمبر', unread: true, folder: 'inbox', body: "مرحباً،\n\nأعجبني الاقتراح الثاني كثيراً. هل يمكنك تكبير الخط قليلاً؟" },
      ];
      return rawMessages.map(m => ({ ...m, priority: getMessagePriority(m.subject + ' ' + m.body) })) as Message[];
  }

  // Default EN
  const rawMessages: Partial<Message>[] = [
    { id: '1', sender: 'Boulangerie Amine', subject: 'URGENT Order Issue', preview: `${greeting} Yacine, there is an error...`, time: '10:42 AM', unread: true, folder: 'inbox', body: `${greeting} Yacine,\n\nThere is an urgent error on the last delivery. Boxes are torn. Need to fix this now or we cancel.\n\n${thanks},\nAmine` },
    { id: '2', sender: 'Dr. Sarah Benali', subject: 'Website Meeting', preview: 'I am available Tuesday...', time: 'Yesterday', unread: false, folder: 'inbox', body: "Hello,\n\nI am available next Tuesday to discuss the clinic website update.\n\nBest,\nDr. Benali" },
    { id: '3', sender: 'Agence Voyage Ibn Battuta', subject: 'Delivery rates question', preview: 'How much for Oran?', time: 'Nov 24', unread: false, folder: 'inbox', body: "Salam,\n\nHow much is delivery to Oran center? Is it free above 50 items?\n\nRegards." },
    { id: '4', sender: 'Me. Mansouri', subject: 'Office Logo', preview: 'Some feedback on design...', time: 'Nov 20', unread: true, folder: 'inbox', body: "Hello,\n\nI really like proposal 2. Can you just make the font bigger?" },
  ];
  return rawMessages.map(m => ({ ...m, priority: getMessagePriority(m.subject + ' ' + m.body) })) as Message[];
};

interface InboxProps {
  lang: Language;
}

export const Inbox: React.FC<InboxProps> = ({ lang }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'starred' | 'sent' | 'drafts' | 'trash'>('inbox');
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  
  // AI Helper States
  const [smartLang, setSmartLang] = useState<SmartReplyLanguage>('all');
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  
  // Compose State
  const [newEmail, setNewEmail] = useState({ to: '', subject: '', body: '' });

  const t = getTranslation(lang);

  useEffect(() => {
    // Only load initial mocks if empty, to preserve state on lang change
    // Or reload if lang changes to update message content languages
    const msgs = getMockMessages(lang);
    setMessages(msgs);
    // Keep selection if exists and found in new list, else select first
    setSelectedMessage(prev => msgs.find(m => m.id === prev?.id) || msgs[0]);
  }, [lang]);

  // When message changes, reset reply text
  useEffect(() => {
    setReplyText('');
    setIsFaqOpen(false);
    // Auto-detect language if possible? For now default to 'all' or keep user preference
  }, [selectedMessage]);

  const filteredMessages = messages.filter(msg => {
    const matchesFolder = msg.folder === activeFolder;
    const matchesSearch = msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          msg.sender.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleSendReply = () => {
    if (!replyText || !selectedMessage) return;
    
    const sentMsg: Message = {
        id: Math.random().toString(),
        sender: 'Me',
        subject: `Re: ${selectedMessage.subject}`,
        preview: replyText,
        time: 'Now',
        unread: false,
        folder: 'sent',
        body: replyText,
        priority: 'normal'
    };
    
    setMessages([...messages, sentMsg]);
    setReplyText('');
    alert('Reply sent! (Simulated)');
  };

  const handleComposeSend = () => {
      const sentMsg: Message = {
        id: Math.random().toString(),
        sender: 'Me',
        subject: newEmail.subject,
        preview: newEmail.body,
        time: 'Now',
        unread: false,
        folder: 'sent',
        body: newEmail.body,
        priority: 'normal'
      };
      setMessages([...messages, sentMsg]);
      setIsComposeOpen(false);
      setNewEmail({ to: '', subject: '', body: '' });
      setActiveFolder('sent');
  };

  const moveToTrash = (id: string) => {
      setMessages(messages.map(m => m.id === id ? { ...m, folder: 'trash' } : m));
      if (selectedMessage?.id === id) setSelectedMessage(null);
  };

  const insertTemplate = (text: string) => {
    setReplyText((prev) => prev ? prev + '\n' + text : text);
    setIsFaqOpen(false);
  };

  const suggestions = selectedMessage 
    ? getSmartSuggestions(selectedMessage.body || '', smartLang) 
    : [];

  return (
    <div className="h-[calc(100vh-140px)] flex bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Pane 1: Folders */}
      <div className="hidden lg:flex w-48 flex-col border-e border-slate-800 p-4 bg-slate-900/20">
        <button 
          onClick={() => setIsComposeOpen(true)}
          className="w-full bg-slate-800 hover:bg-slate-700 text-starlight py-2 px-4 rounded-lg mb-6 flex items-center gap-2 border border-slate-700 transition-colors"
        >
          <PenSquare className="w-4 h-4" />
          <span className="text-sm font-medium">{t.compose}</span>
        </button>
        <div className="space-y-1">
          {['inbox', 'starred', 'sent', 'drafts', 'trash'].map((key) => {
            const folderKey = key as 'inbox' | 'starred' | 'sent' | 'drafts' | 'trash';
            const folderName = t.folders[folderKey];
            const isActive = activeFolder === key;
            const count = messages.filter(m => m.folder === key && m.unread).length;
            
            return (
              <button 
                key={key} 
                onClick={() => setActiveFolder(folderKey)}
                className={`w-full text-start px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between ${isActive ? 'bg-neon-flow/10 text-neon-flow' : 'text-nebula-grey hover:bg-white/5'}`}
              >
                {folderName}
                {count > 0 && <span className="bg-neon-flow text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">{count}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pane 2: Message List */}
      <div className="w-full md:w-80 lg:w-96 border-e border-slate-800 flex flex-col bg-slate-900/10">
        <div className="p-4 border-b border-slate-800">
          <div className="relative">
            <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder={t.search} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950/50 border border-slate-700 rounded-lg ps-9 pe-4 py-2 text-sm text-starlight placeholder-slate-600 focus:outline-none focus:border-neon-flow/50"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredMessages.length === 0 ? (
             <div className="p-8 text-center text-slate-500 text-sm">No messages</div>
          ) : (
            <AnimatePresence>
            {filteredMessages.map((msg) => (
                <motion.div 
                    key={msg.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    onClick={() => setSelectedMessage(msg)}
                    className={`p-4 border-b border-slate-800 cursor-pointer hover:bg-white/5 transition-colors relative ${selectedMessage?.id === msg.id ? 'bg-white/5' : ''}`}
                >
                {msg.unread && (
                    <div className="absolute start-0 top-0 bottom-0 w-1 bg-neon-flow shadow-[0_0_10px_#10B981]"></div>
                )}
                <div className="flex justify-between mb-1">
                    <h4 className={`text-sm truncate pe-2 ${msg.unread ? 'font-bold text-starlight' : 'font-medium text-slate-300'}`}>{msg.sender}</h4>
                    <span className="text-[10px] text-slate-500 flex-shrink-0">{msg.time}</span>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  {msg.priority === 'urgent' && <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 rounded uppercase font-bold tracking-wider">Urgent</span>}
                  {msg.priority === 'high' && <span className="text-[10px] bg-orange-500/20 text-orange-400 px-1.5 rounded uppercase font-bold tracking-wider">High</span>}
                  <p className={`text-xs truncate ${msg.unread ? 'text-starlight font-medium' : 'text-slate-400'}`}>{msg.subject}</p>
                </div>
                <p className="text-[11px] text-slate-500 truncate">{msg.preview}</p>
                </motion.div>
            ))}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Pane 3: Conversation View */}
      <AnimatePresence mode="wait">
      {selectedMessage ? (
          <motion.div 
            key={selectedMessage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="hidden md:flex flex-1 flex-col bg-[#0B0E14]/50 relative"
          >
            <div className="p-6 border-b border-slate-800 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  {selectedMessage.priority === 'urgent' && <AlertCircle className="w-5 h-5 text-red-500 animate-pulse" />}
                  <h2 className="text-xl font-display font-bold text-starlight">{selectedMessage.subject}</h2>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                    {selectedMessage.sender.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-starlight">{selectedMessage.sender} <span className="text-slate-500 font-normal">&lt;{selectedMessage.sender.toLowerCase().replace(' ', '.')}@gmail.com&gt;</span></p>
                    <p className="text-xs text-slate-500">to me</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                 <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-starlight"><Star className="w-4 h-4" /></button>
                 <button onClick={() => moveToTrash(selectedMessage.id)} className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                 <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-starlight"><MoreVertical className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="flex-1 p-8 overflow-y-auto">
              <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
                {selectedMessage.body}
              </div>
            </div>

            {/* Smart Assist Panel */}
            <div className="px-4 pb-2">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900/80 border border-slate-700/50 rounded-t-xl backdrop-blur-md p-3 transition-all hover:border-slate-600"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-neon-flow" />
                    <span className="text-xs font-bold text-neon-flow uppercase tracking-widest">AI Smart Assist</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {/* Language Filter */}
                    <div className="flex bg-slate-950/50 rounded-lg p-0.5 border border-slate-800">
                      {(['all', 'fr', 'ar', 'dar'] as SmartReplyLanguage[]).map(l => (
                        <button 
                          key={l}
                          onClick={() => setSmartLang(l)}
                          className={`text-[9px] font-bold px-2 py-1 rounded-md transition-all uppercase ${smartLang === l ? 'bg-slate-800 text-starlight shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>

                    <div className="h-3 w-[1px] bg-slate-700"></div>

                    {/* FAQ Button */}
                    <div className="relative">
                      <button 
                        onClick={() => setIsFaqOpen(!isFaqOpen)}
                        className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition-all ${isFaqOpen ? 'bg-neon-flow/10 text-neon-flow border-neon-flow' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-starlight hover:border-slate-600'}`}
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>FAQ</span>
                      </button>
                      
                      {/* FAQ Dropdown */}
                      <AnimatePresence>
                      {isFaqOpen && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 bottom-full mb-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden ring-1 ring-white/10"
                        >
                          <div className="p-2.5 bg-slate-950/50 border-b border-slate-800 text-[9px] font-bold text-slate-400 uppercase tracking-wider flex justify-between items-center">
                            <span>Quick Replies</span>
                            <button onClick={() => setIsFaqOpen(false)} className="text-[9px] bg-slate-800 px-1 rounded text-slate-500 hover:text-white">X</button>
                          </div>
                          <div className="max-h-48 overflow-y-auto custom-scrollbar p-1">
                            {FAQ_RESPONSES.map(faq => (
                              <button
                                key={faq.id}
                                onClick={() => insertTemplate(faq.text)}
                                className="w-full text-left px-3 py-2.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors group"
                              >
                                <span className="block font-medium mb-0.5 group-hover:text-neon-flow transition-colors">{faq.questionLabel}</span>
                                <span className="block text-[10px] text-slate-500 line-clamp-1">{faq.text}</span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-1">
                  {suggestions.map((tpl) => (
                    <motion.button 
                      key={tpl.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => insertTemplate(tpl.text)}
                      className="whitespace-nowrap flex-shrink-0 px-3 py-2 bg-slate-800/50 hover:bg-slate-700 border border-slate-700/50 hover:border-slate-600 rounded-lg text-xs text-slate-200 transition-all hover:shadow-lg hover:shadow-neon-flow/5 group flex flex-col items-start gap-1 min-w-[120px]"
                      title={tpl.text}
                    >
                      <span className="font-semibold text-neon-flow group-hover:text-emerald-400 text-[10px] uppercase tracking-wider">{tpl.label}</span>
                      <span className="text-[10px] text-slate-500 line-clamp-1 w-full opacity-70">{tpl.text}</span>
                    </motion.button>
                  ))}
                  {suggestions.length === 0 && (
                    <div className="w-full py-2 text-center text-xs text-slate-600 italic border border-dashed border-slate-800 rounded-lg">
                      No suggestions for this context.
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-900/20 relative">
               <div className="border border-slate-700 rounded-xl bg-slate-950/50 p-2 focus-within:border-slate-500 transition-colors">
                 <textarea 
                    className="w-full bg-transparent text-sm text-starlight placeholder-slate-600 p-2 focus:outline-none resize-none h-20"
                    placeholder={`${t.reply}...`}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                 />
                 <div className="flex justify-between items-center px-2 pb-1">
                   <div className="flex gap-2 text-slate-500 relative">
                      <Paperclip className="w-4 h-4 hover:text-starlight cursor-pointer" />
                      <Smile className="w-4 h-4 hover:text-starlight cursor-pointer" />
                   </div>
                   <button 
                    onClick={handleSendReply}
                    className="bg-neon-flow hover:bg-emerald-400 text-black text-sm font-bold px-4 py-1.5 rounded-lg flex items-center gap-2"
                   >
                     <Reply className="w-3 h-3" /> {t.send}
                   </button>
                 </div>
               </div>
            </div>
          </motion.div>
      ) : (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="hidden md:flex flex-1 flex-col items-center justify-center text-slate-600 bg-[#0B0E14]/50"
          >
            Select a message to view
          </motion.div>
      )}
      </AnimatePresence>
      
      {/* Compose Modal */}
      <Modal isOpen={isComposeOpen} onClose={() => setIsComposeOpen(false)} title={t.compose}>
          <div className="space-y-4">
              <input 
                  type="text" 
                  placeholder="To" 
                  className="w-full bg-slate-800 border-b border-slate-700 p-2 outline-none text-starlight"
                  value={newEmail.to}
                  onChange={e => setNewEmail({...newEmail, to: e.target.value})}
              />
              <input 
                  type="text" 
                  placeholder="Subject" 
                  className="w-full bg-slate-800 border-b border-slate-700 p-2 outline-none text-starlight"
                  value={newEmail.subject}
                  onChange={e => setNewEmail({...newEmail, subject: e.target.value})}
              />
              <textarea 
                  placeholder="Message..." 
                  className="w-full bg-slate-800 p-2 outline-none text-starlight h-40 resize-none"
                  value={newEmail.body}
                  onChange={e => setNewEmail({...newEmail, body: e.target.value})}
              />
               <div className="flex justify-end gap-3 pt-2">
                 <button onClick={() => setIsComposeOpen(false)} className="px-4 py-2 rounded-lg text-slate-400 hover:text-white transition-colors">
                    {t.cancel}
                 </button>
                 <button onClick={handleComposeSend} className="px-4 py-2 rounded-lg bg-neon-flow text-black font-bold hover:bg-emerald-400 transition-colors">
                    {t.send}
                 </button>
              </div>
          </div>
      </Modal>
    </div>
  );
};
