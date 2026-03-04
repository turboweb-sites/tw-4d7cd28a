export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'analyst';
  avatar?: string;
}

export interface Project {
  id: string;
  name: string;
  state: string;
  city: string;
  budget: number;
  spent: number;
  status: 'on-track' | 'at-risk' | 'delayed' | 'completed';
  startDate: string;
  endDate: string;
  manager: string;
  type: string;
}

export interface MaterialPrice {
  id: string;
  material: string;
  category: 'steel' | 'concrete' | 'lumber' | 'copper' | 'cement' | 'aggregates';
  unit: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  changePercent: number;
  forecast1m: number;
  forecast3m: number;
  forecast6m: number;
  history: PricePoint[];
  region: string;
}

export interface PricePoint {
  date: string;
  price: number;
  forecast?: number;
}

export interface DelayRisk {
  id: string;
  projectId: string;
  projectName: string;
  category: 'weather' | 'supply-chain' | 'regulatory' | 'labor' | 'logistics';
  probability: number;
  impact: 'low' | 'medium' | 'high' | 'critical';
  estimatedDelay: number;
  description: string;
  cascadeEffect: string[];
  mitigations: string[];
  source: string;
}

export interface Supplier {
  id: string;
  name: string;
  materials: string[];
  rating: number;
  leadTime: number;
  priceIndex: number;
  location: string;
  risk: 'low' | 'medium' | 'high';
  certifications: string[];
}

export interface EstimateItem {
  id: string;
  description: string;
  material: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  regionalFactor: number;
  adjustedPrice: number;
}

export interface Alert {
  id: string;
  type: 'price' | 'delay' | 'supply' | 'weather' | 'budget';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionRequired: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  attachments?: string[];
}

export interface RegionalFactor {
  state: string;
  stateCode: string;
  costIndex: number;
  laborIndex: number;
  region: 'northeast' | 'southeast' | 'midwest' | 'southwest' | 'west';
}

export interface Report {
  id: string;
  name: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  format: 'pdf' | 'csv' | 'excel';
  generatedAt: string;
  size: string;
}

export type UnitSystem = 'imperial' | 'metric';
export type Theme = 'light' | 'dark';