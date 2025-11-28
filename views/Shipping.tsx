
import React, { useState } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Shipment, Language, CurrencyDisplay } from '../types';
import { getTranslation } from '../utils/translations';
import { formatCurrency } from '../utils/formatting';
import { Search, Package, Truck, CheckCircle2, AlertCircle, RefreshCw, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const initialShipments: Shipment[] = [
    { id: '1', trackingNumber: 'YAL-DZ-8842', customerName: 'Samir Khelil', destination: 'Oran', carrier: 'Yalidine', status: 'in-transit', date: '2023-11-28', value: 4500 },
    { id: '2', trackingNumber: 'ZR-100234', customerName: 'Farida Mansouri', destination: 'Alger', carrier: 'ZR Express', status: 'delivered', date: '2023-11-26', value: 12000 },
    { id: '3', trackingNumber: 'NO-9921', customerName: 'Boutique Elegance', destination: 'Constantine', carrier: 'Nord Ouest', status: 'returned', date: '2023-11-25', value: 8500 },
    { id: '4', trackingNumber: 'YAL-DZ-8901', customerName: 'Ahmed Benali', destination: 'Sétif', carrier: 'Yalidine', status: 'pending', date: '2023-11-29', value: 3200 },
    { id: '5', trackingNumber: 'KZ-4451', customerName: 'Techno Store', destination: 'Tlemcen', carrier: 'Kazi Tour', status: 'in-transit', date: '2023-11-27', value: 25000 },
];

interface ShippingProps {
    lang: Language;
    currencyDisplay: CurrencyDisplay;
}

export const Shipping: React.FC<ShippingProps> = ({ lang, currencyDisplay }) => {
    const t = getTranslation(lang);
    const [shipments] = useState<Shipment[]>(initialShipments);
    const [filter, setFilter] = useState<'all' | 'pending' | 'in-transit' | 'delivered' | 'returned'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'text-neon-flow bg-neon-flow/10 border-neon-flow/20';
            case 'in-transit': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            case 'returned': return 'text-red-400 bg-red-400/10 border-red-400/20';
            default: return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'delivered': return <CheckCircle2 className="w-4 h-4" />;
            case 'in-transit': return <Truck className="w-4 h-4" />;
            case 'returned': return <AlertCircle className="w-4 h-4" />;
            default: return <Package className="w-4 h-4" />;
        }
    };

    const filteredShipments = shipments.filter(s => {
        const matchesFilter = filter === 'all' || s.status === filter;
        const matchesSearch = s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              s.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              s.destination.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-display font-bold text-starlight">{t.shippingTracker}</h2>
                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                         <Search className="absolute start-3 top-2.5 w-4 h-4 text-slate-500" />
                         <input 
                            type="text" 
                            placeholder="Tracking #, Client, Wilaya..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-full ps-9 pe-4 py-2 text-sm text-starlight focus:border-neon-flow outline-none"
                         />
                    </div>
                    <button className="bg-slate-800 hover:bg-slate-700 text-starlight p-2 rounded-full border border-slate-700 transition-colors">
                        <RefreshCw className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Status Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                {['all', 'pending', 'in-transit', 'delivered', 'returned'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`
                            px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all whitespace-nowrap
                            ${filter === f 
                                ? 'bg-starlight text-black border-starlight' 
                                : 'bg-slate-900/50 text-slate-500 border-slate-700 hover:border-slate-500 hover:text-slate-300'}
                        `}
                    >
                        {f === 'all' ? 'All' : (t[(f === 'in-transit' ? 'inTransit' : f) as keyof typeof t] as string) || f}
                    </button>
                ))}
            </div>

            <GlassCard className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 text-xs uppercase text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">{t.trackingNumber}</th>
                                <th className="px-6 py-4">{t.name}</th>
                                <th className="px-6 py-4">{t.destination}</th>
                                <th className="px-6 py-4">{t.carrier}</th>
                                <th className="px-6 py-4 text-right">{t.value}</th>
                                <th className="px-6 py-4">{t.status}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredShipments.map((shipment, index) => (
                                <motion.tr 
                                    key={shipment.id} 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-slate-800/30 transition-colors"
                                >
                                    <td className="px-6 py-4 text-sm font-mono text-neon-flow">{shipment.trackingNumber}</td>
                                    <td className="px-6 py-4 text-sm text-starlight font-medium">{shipment.customerName}</td>
                                    <td className="px-6 py-4 text-sm text-slate-400">{shipment.destination}</td>
                                    <td className="px-6 py-4 text-sm text-slate-400">
                                        <span className="inline-flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                            {shipment.carrier}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-starlight text-right font-mono">{formatCurrency(shipment.value, currencyDisplay)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${getStatusColor(shipment.status)}`}>
                                            {getStatusIcon(shipment.status)}
                                            {(t[(shipment.status === 'in-transit' ? 'inTransit' : shipment.status) as keyof typeof t] as string) || shipment.status}
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredShipments.length === 0 && (
                    <div className="p-12 text-center text-slate-500">
                        <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
                        <p>No shipments found</p>
                    </div>
                )}
            </GlassCard>
        </div>
    );
};
