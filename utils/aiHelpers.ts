
import { SmartTemplate, FAQResponse, MessagePriority, Contact, SmartReplyLanguage } from '../types';

// 1. Localized AI Smart Reply Templates
export const SMART_TEMPLATES: SmartTemplate[] = [
  // French (FR)
  { id: 'fr-1', language: 'fr', category: 'greeting', label: 'Bonjour (Formal)', text: 'Bonjour, merci de nous avoir contactés.' },
  { id: 'fr-2', language: 'fr', category: 'confirmation', label: 'Confirmer Commande', text: 'Votre commande a bien été validée. L\'expédition se fera sous 24h.' },
  { id: 'fr-3', language: 'fr', category: 'delay', label: 'Retard Livraison', text: 'Toutes nos excuses pour ce retard. Votre colis est en cours d\'acheminement.' },
  { id: 'fr-4', language: 'fr', category: 'cod_reminder', label: 'Rappel Paiement', text: 'Pour rappel, le paiement s\'effectue à la livraison (Cash on Delivery).' },
  { id: 'fr-5', language: 'fr', category: 'thanks', label: 'Remerciement', text: 'Merci pour votre confiance. À bientôt !' },
  { id: 'fr-6', language: 'fr', category: 'delivery', label: 'Infos Livraison', text: 'La livraison prend 2 à 4 jours ouvrables. Le livreur vous contactera avant son passage.' },
  
  // Arabic (AR)
  { id: 'ar-1', language: 'ar', category: 'greeting', label: 'ترحيب', text: 'أهلاً بك، شكراً لتواصلك معنا.' },
  { id: 'ar-2', language: 'ar', category: 'confirmation', label: 'تأكيد الطلب', text: 'تم تأكيد طلبك بنجاح. سيتم الشحن قريباً.' },
  { id: 'ar-3', language: 'ar', category: 'delay', label: 'تأخير', text: 'نعتذر عن التأخير، الطلبية في طريقها إليكم.' },
  { id: 'ar-4', language: 'ar', category: 'thanks', label: 'شكر', text: 'شكراً لثقتكم بخدماتنا.' },
  { id: 'ar-5', language: 'ar', category: 'cod_reminder', label: 'الدفع عند الاستلام', text: 'يرجى العلم أن الدفع سيكون عند استلام الطلبية.' },
  // New Delivery Templates
  { id: 'ar-6', language: 'ar', category: 'delivery', label: 'وقت التوصيل', text: 'يستغرق التوصيل عادةً من 2 إلى 5 أيام عمل حسب الولاية. سنقوم بالاتصال بك قبل الوصول.' },
  { id: 'ar-7', language: 'ar', category: 'delivery', label: 'تأكيد العنوان', text: 'يرجى إرسال الموقع الدقيق (GPS) أو العنوان الكامل لتسهيل عملية التوصيل.' },
  { id: 'ar-8', language: 'ar', category: 'delivery', label: 'تكلفة الشحن', text: 'سعر التوصيل يعتمد على الولاية. يرجى تزويدنا بالعنوان الدقيق لتحديد التكلفة النهائية.' },

  // Darija (DAR)
  { id: 'dar-1', language: 'dar', category: 'greeting', label: 'Salam', text: 'Salam, merhba bik. Kifach naqdar n3awnak?' },
  { id: 'dar-2', language: 'dar', category: 'confirmation', label: 'Confirmation', text: 'C bon khouya, la commande rahi validée. N3aytoulak ki telhaq.' },
  { id: 'dar-3', language: 'dar', category: 'delivery', label: 'Tawsil', text: 'Livraison 58 wilayas, tawsil htal bab dar.' },
  { id: 'dar-4', language: 'dar', category: 'cod_reminder', label: 'Khlas', text: 'Lkhlas ki telhaq la commande (main à main).' },
  { id: 'dar-5', language: 'dar', category: 'thanks', label: 'Sahit', text: 'Sahit, baraka Allahufik 3la tiqa ta3ek.' },
];

// 2. Micro FAQ Data
export const FAQ_RESPONSES: FAQResponse[] = [
  { id: 'faq-1', questionLabel: 'Temps de livraison ?', text: 'La livraison prend 2 à 4 jours ouvrables pour le Nord, et jusqu\'à 6 jours pour le Sud.' },
  { id: 'faq-2', questionLabel: 'Tarifs de livraison ?', text: 'Alger: 400 DA. Autres wilayas (Nord): 600 DA. Sud: 900 DA.' },
  { id: 'faq-3', questionLabel: 'Politique de retour ?', text: 'Vous pouvez vérifier le colis à la livraison. Retour gratuit si le produit est défectueux.' },
  { id: 'faq-4', questionLabel: 'Horaires ?', text: 'Nous sommes ouverts de Samedi à Jeudi, de 9h à 18h.' },
];

// 3. Helper Functions

/**
 * Determines message priority based on keywords.
 */
export const getMessagePriority = (text: string): MessagePriority => {
  const t = text.toLowerCase();
  if (t.includes('urgent') || t.includes('problème') || t.includes('erreur') || t.includes('annuler') || t.includes('fautive')) return 'urgent';
  if (t.includes('commande') || t.includes('prix') || t.includes('devis') || t.includes('disponible')) return 'high';
  if (t.includes('question') || t.includes('info')) return 'normal';
  return 'low';
};

/**
 * Categorizes a client based on order statistics.
 */
export const getClientCategory = (contact: Contact): 'VIP' | 'Active' | 'New' | 'At Risk' => {
  const orderCount = contact.ordersCount || 0;
  if (orderCount > 10) return 'VIP';
  if (orderCount >= 3) return 'Active';
  if (contact.status === 'cold') return 'At Risk';
  return 'New';
};

/**
 * Returns suggested templates based on context of the last message.
 */
export const getSmartSuggestions = (messageText: string, langFilter: SmartReplyLanguage): SmartTemplate[] => {
  const t = messageText.toLowerCase();
  let contextCategory: string | null = null;

  // Context detection rules
  if (t.includes('livraison') || t.includes('delivery') || t.includes('tawsil') || t.includes('wakt') || t.includes('adresse') || t.includes('address')) {
    contextCategory = 'delivery';
  } else if (t.includes('retard') || t.includes('late') || t.includes('smah') || t.includes('désolé')) {
    contextCategory = 'delay';
  } else if (t.includes('prix') || t.includes('khalas') || t.includes('pay') || t.includes('paiement')) {
    contextCategory = 'cod_reminder';
  } else if (t.includes('bonjour') || t.includes('salam') || t.includes('salut') || t.includes('hello')) {
    contextCategory = 'greeting';
  } else if (t.includes('merci') || t.includes('thanks') || t.includes('choukran')) {
    contextCategory = 'thanks';
  }

  return SMART_TEMPLATES.filter(tpl => {
    // Language Filter
    const langMatch = langFilter === 'all' || tpl.language === langFilter;
    
    // Category Matching
    // If context detected, prioritize that category. Otherwise show greetings/confirmation/delivery if generic
    let catMatch = true;
    if (contextCategory) {
      // Prioritize the detected context
      catMatch = tpl.category === contextCategory || tpl.category === 'greeting'; 
    }
    
    return langMatch && catMatch;
  }).slice(0, 5); // Limit to 5 suggestions
};
