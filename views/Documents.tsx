
import React, { useState, useEffect } from 'react';
import { GlassCard } from '../components/ui/GlassCard';
import { Document, Language } from '../types';
import { getTranslation } from '../utils/translations';
import { FileText, Image as ImageIcon, File, Upload, Download, MoreVertical } from 'lucide-react';
import { Modal } from '../components/ui/Modal';

const getInitialDocs = (lang: Language): Document[] => {
  if (lang === 'fr') {
     return [
        { id: '1', name: 'Contrat_Pharmacie_Chifa.pdf', type: 'pdf', size: '2.4 MB', date: '2023-11-20', sharedWith: [] },
        { id: '2', name: 'Maquette_Logo_v2.png', type: 'image', size: '4.1 MB', date: '2023-11-21', sharedWith: [] },
        { id: '3', name: 'Devis_Agence_Voyage.pdf', type: 'pdf', size: '1.2 MB', date: '2023-11-18', sharedWith: [] },
        { id: '4', name: 'Notes_Reunion_Clinique.doc', type: 'doc', size: '500 KB', date: '2023-11-15', sharedWith: [] },
    ];
  } else if (lang === 'ar') {
     return [
        { id: '1', name: 'عقد_صيدلية_الشفاء.pdf', type: 'pdf', size: '2.4 MB', date: '2023-11-20', sharedWith: [] },
        { id: '2', name: 'نموذج_الشعار_v2.png', type: 'image', size: '4.1 MB', date: '2023-11-21', sharedWith: [] },
        { id: '3', name: 'عرض_سعر_وكالة_سفر.pdf', type: 'pdf', size: '1.2 MB', date: '2023-11-18', sharedWith: [] },
        { id: '4', name: 'ملاحظات_اجتماع_العيادة.doc', type: 'doc', size: '500 KB', date: '2023-11-15', sharedWith: [] },
    ];
  }
  return [
    { id: '1', name: 'Contrat_Pharmacie_Chifa.pdf', type: 'pdf', size: '2.4 MB', date: '2023-11-20', sharedWith: [] },
    { id: '2', name: 'Maquette_Logo_v2.png', type: 'image', size: '4.1 MB', date: '2023-11-21', sharedWith: [] },
    { id: '3', name: 'Devis_Agence_Voyage.pdf', type: 'pdf', size: '1.2 MB', date: '2023-11-18', sharedWith: [] },
    { id: '4', name: 'Notes_Reunion_Clinique.doc', type: 'doc', size: '500 KB', date: '2023-11-15', sharedWith: [] },
  ];
};

interface DocumentsProps {
    lang: Language;
}

export const Documents: React.FC<DocumentsProps> = ({ lang }) => {
    const t = getTranslation(lang);
    const [docs, setDocs] = useState<Document[]>([]);
    const [isUploadOpen, setIsUploadOpen] = useState(false);

    useEffect(() => {
        setDocs(getInitialDocs(lang));
    }, [lang]);

    const handleUpload = () => {
        // Simulating upload
        const newDoc: Document = {
            id: Math.random().toString(),
            name: 'New_Upload_File.pdf',
            type: 'pdf',
            size: '1.5 MB',
            date: new Date().toISOString().split('T')[0],
            sharedWith: []
        };
        setDocs([newDoc, ...docs]);
        setIsUploadOpen(false);
    };

    const getIcon = (type: string) => {
        switch(type) {
            case 'pdf': return <FileText className="w-8 h-8 text-red-400" />;
            case 'image': return <ImageIcon className="w-8 h-8 text-blue-400" />;
            default: return <File className="w-8 h-8 text-slate-400" />;
        }
    };

    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                <h2 className="text-3xl font-display font-bold text-starlight">{t.documents}</h2>
                <button 
                    onClick={() => setIsUploadOpen(true)}
                    className="bg-slate-800 hover:bg-slate-700 text-starlight py-2 px-4 rounded-lg flex items-center gap-2 border border-slate-700 transition-colors"
                >
                    <Upload className="w-4 h-4" />
                    <span>{t.uploadFile}</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {docs.map(doc => (
                    <GlassCard key={doc.id} className="group relative flex flex-col items-center text-center p-6 hover:border-slate-600 transition-all">
                        <div className="mb-4 p-4 bg-slate-800/50 rounded-2xl group-hover:scale-105 transition-transform">
                            {getIcon(doc.type)}
                        </div>
                        <h3 className="text-sm font-medium text-starlight truncate w-full mb-1">{doc.name}</h3>
                        <p className="text-xs text-slate-500">{doc.size} • {doc.date}</p>
                        
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                             <button className="p-1.5 bg-slate-800 rounded-lg hover:bg-neon-flow hover:text-black transition-colors">
                                 <Download className="w-3 h-3" />
                             </button>
                        </div>
                    </GlassCard>
                ))}
            </div>

            <Modal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} title={t.uploadFile}>
                 <div className="border-2 border-dashed border-slate-700 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:border-neon-flow/50 transition-colors cursor-pointer" onClick={handleUpload}>
                     <Upload className="w-10 h-10 text-slate-500 mb-4" />
                     <p className="text-starlight font-medium">Click to upload</p>
                     <p className="text-xs text-slate-500 mt-2">SVG, PNG, JPG or PDF (max. 10MB)</p>
                 </div>
                 <div className="flex justify-end gap-3 pt-6">
                    <button onClick={() => setIsUploadOpen(false)} className="px-4 py-2 text-slate-400 hover:text-white">{t.cancel}</button>
                 </div>
            </Modal>
        </div>
    );
};
