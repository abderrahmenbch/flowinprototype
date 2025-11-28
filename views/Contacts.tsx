
import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Contact, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { Search, Plus, Phone, Mail, MoreHorizontal, User } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import { getClientCategory } from '../utils/aiHelpers';
import { motion } from 'framer-motion';

const getInitialContacts = (lang: Language): Contact[] => {
  if (lang === 'fr') {
    return [
      { id: '1', name: 'Amine Khelil', email: 'amine@patisserie.dz', role: 'Propriétaire', company: 'Pâtisserie Amine', phone: '0550123456', status: 'active', lastContacted: '2023-11-20', ordersCount: 12 },
      { id: '2', name: 'Dr. Sarah Benali', email: 'contact@clinique-benali.dz', role: 'Directrice', company: 'Clinique Benali', phone: '0661987654', status: 'active', lastContacted: '2023-11-22', ordersCount: 4 },
      { id: '3', name: 'Karim Bouzid', email: 'karim@agence-ibn-battuta.com', role: 'Gérant', company: 'Agence Voyage Ibn Battuta', phone: '0770112233', status: 'lead', lastContacted: '2023-11-15', ordersCount: 1 },
      { id: '4', name: 'Leila Mansouri', email: 'leila@cabinet-mansouri.dz', role: 'Avocate', company: 'Cabinet Mansouri', phone: '0555443322', status: 'cold', lastContacted: '2023-10-30', ordersCount: 0 },
    ];
  } else if (lang === 'ar') {
    return [
      { id: '1', name: 'أمين خليل', email: 'amine@patisserie.dz', role: 'المالك', company: 'حلويات أمين', phone: '0550123456', status: 'active', lastContacted: '2023-11-20', ordersCount: 12 },
      { id: '2', name: 'د. سارة بن علي', email: 'contact@clinique-benali.dz', role: 'المديرة', company: 'عيادة بن علي', phone: '0661987654', status: 'active', lastContacted: '2023-11-22', ordersCount: 4 },
      { id: '3', name: 'كريم بوزيد', email: 'karim@agence-ibn-battuta.com', role: 'المسير', company: 'وكالة سفر ابن بطوطة', phone: '0770112233', status: 'lead', lastContacted: '2023-11-15', ordersCount: 1 },
      { id: '4', name: 'ليلى منصوري', email: 'leila@cabinet-mansouri.dz', role: 'محامية', company: 'مكتب منصوري', phone: '0555443322', status: 'cold', lastContacted: '2023-10-30', ordersCount: 0 },
    ];
  }
  return [
    { id: '1', name: 'Amine Khelil', email: 'amine@patisserie.dz', role: 'Owner', company: 'Pâtisserie Amine', phone: '0550123456', status: 'active', lastContacted: '2023-11-20', ordersCount: 12 },
    { id: '2', name: 'Dr. Sarah Benali', email: 'contact@clinique-benali.dz', role: 'Director', company: 'Clinique Benali', phone: '0661987654', status: 'active', lastContacted: '2023-11-22', ordersCount: 4 },
    { id: '3', name: 'Karim Bouzid', email: 'karim@agence-ibn-battuta.com', role: 'Manager', company: 'Agence Voyage Ibn Battuta', phone: '0770112233', status: 'lead', lastContacted: '2023-11-15', ordersCount: 1 },
    { id: '4', name: 'Leila Mansouri', email: 'leila@cabinet-mansouri.dz', role: 'Lawyer', company: 'Cabinet Mansouri', phone: '0555443322', status: 'cold', lastContacted: '2023-10-30', ordersCount: 0 },
  ];
};

interface ContactsProps {
    lang: Language;
}

export const Contacts: React.FC<ContactsProps> = ({ lang }) => {
    const t = getTranslation(lang);
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newContact, setNewContact] = useState<Partial<Contact>>({ name: '', email: '', company: '', phone: '' });

    useEffect(() => {
        setContacts(getInitialContacts(lang));
    }, [lang]);

    const handleAddContact = () => {
        if (!newContact.name) return;
        const contact: Contact = {
            id: Math.random().toString(),
            name: newContact.name || '',
            email: newContact.email || '',
            company: newContact.company || '',
            phone: newContact.phone || '',
            role: 'Contact',
            status: 'lead',
            lastContacted: 'Never',
            ordersCount: 0
        };
        setContacts([...contacts, contact]);
        setIsModalOpen(false);
        setNewContact({ name: '', email: '', company: '', phone: '' });
    };

    const filtered = contacts.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getCategoryBadge = (category: string) => {
        switch(category) {
            case 'VIP': return <span className="text-[10px] font-bold bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/30">VIP</span>;
            case 'Active': return <span className="text-[10px] font-bold bg-neon-flow/20 text-neon-flow px-2 py-0.5 rounded-full border border-neon-flow/30">Active</span>;
            case 'At Risk': return <span className="text-[10px] font-bold bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30">At Risk</span>;
            default: return <span className="text-[10px] font-bold bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full">New</span>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-display font-bold text-starlight">{t.contacts}</h2>
                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                         <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-500" />
                         <input 
                            type="text" 
                            placeholder={t.search} 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-full ps-9 pe-4 py-2 text-sm text-starlight focus:border-neon-flow outline-none"
                         />
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="bg-neon-flow hover:bg-emerald-400 text-black font-bold py-2 px-4 rounded-full flex items-center gap-2 transition-all"
                    >
                        <Plus className="w-5 h-5" />
                        <span className="hidden sm:inline">{t.addContact}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((contact, index) => {
                    const category = getClientCategory(contact);
                    return (
                        <GlassCard key={contact.id} delay={index * 0.05} hoverEffect className="hover:border-slate-600 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-starlight font-bold">
                                        {contact.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-starlight">{contact.name}</h3>
                                            {getCategoryBadge(category)}
                                        </div>
                                        <p className="text-xs text-nebula-grey">{contact.role} @ {contact.company}</p>
                                    </div>
                                </div>
                                <button className="text-slate-500 hover:text-white">
                                    <MoreHorizontal className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                    <Mail className="w-4 h-4" />
                                    <span className="truncate">{contact.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                    <Phone className="w-4 h-4" />
                                    <span>{contact.phone}</span>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-4 pt-4 border-t border-slate-700/50">
                                <button className="flex-1 py-1.5 text-xs font-medium bg-slate-800 rounded-lg hover:bg-slate-700 text-starlight transition-colors">{t.send} Email</button>
                                <button className="flex-1 py-1.5 text-xs font-medium bg-slate-800 rounded-lg hover:bg-slate-700 text-starlight transition-colors">Call</button>
                            </div>
                        </GlassCard>
                    );
                })}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.addContact}>
                <div className="space-y-4">
                    <input type="text" placeholder={t.name} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight outline-none" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} />
                    <input type="text" placeholder={t.company} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight outline-none" value={newContact.company} onChange={e => setNewContact({...newContact, company: e.target.value})} />
                    <input type="email" placeholder={t.email} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight outline-none" value={newContact.email} onChange={e => setNewContact({...newContact, email: e.target.value})} />
                    <input type="tel" placeholder={t.phone} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-starlight outline-none" value={newContact.phone} onChange={e => setNewContact({...newContact, phone: e.target.value})} />
                    <div className="flex gap-3 pt-2">
                        <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 rounded-lg border border-slate-700 text-slate-400">{t.cancel}</button>
                        <button onClick={handleAddContact} className="flex-1 py-2 rounded-lg bg-neon-flow text-black font-bold">{t.save}</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};
