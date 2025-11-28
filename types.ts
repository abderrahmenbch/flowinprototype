
export type ViewState = 'dashboard' | 'inbox' | 'pipeline' | 'contacts' | 'documents' | 'settings' | 'shipping';
export type Language = 'en' | 'fr' | 'ar';
export type CurrencyDisplay = 'full' | 'compact';

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'Admin' | 'Standard';
  email: string;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  company: string;
  stage: 'lead-in' | 'contact-made' | 'negotiation' | 'won';
  lastActivity: string; // ISO Date
  decay?: boolean; // If true, show red warning (untouched > 7 days)
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  role: string;
  company: string;
  phone: string;
  status: 'active' | 'cold' | 'lead';
  lastContacted: string;
  // AI Helper props
  ordersCount?: number;
  lastOrderDate?: string;
}

export type MessagePriority = 'urgent' | 'high' | 'normal' | 'low';

export interface Message {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  folder: 'inbox' | 'starred' | 'sent' | 'drafts' | 'trash';
  body?: string;
  avatar?: string;
  priority?: MessagePriority;
}

export interface Task {
  id: string;
  title: string;
  due: string; // 'Today' | 'Tomorrow' | Date
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'doc';
  size: string;
  date: string;
  sharedWith: string[];
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  customerName: string;
  destination: string; // Wilaya
  carrier: 'Yalidine' | 'ZR Express' | 'Nord Ouest' | 'Kazi Tour' | 'DHL';
  status: 'pending' | 'in-transit' | 'delivered' | 'returned';
  date: string;
  value: number;
}

// AI Helper Types
export type SmartReplyLanguage = 'all' | 'ar' | 'fr' | 'dar';

export interface SmartTemplate {
  id: string;
  language: 'ar' | 'fr' | 'dar';
  category: 'greeting' | 'confirmation' | 'delay' | 'cod_reminder' | 'thanks' | 'closing' | 'delivery';
  label: string;
  text: string;
}

export interface FAQResponse {
  id: string;
  questionLabel: string;
  text: string;
}