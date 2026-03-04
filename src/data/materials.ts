export interface MaterialPricePoint {
  date: string;
  price: number;
  predicted?: number;
}

export interface Material {
  id: string;
  name: string;
  unit: string;
  currentPrice: number;
  previousPrice: number;
  change: number;
  changePercent: number;
  trend: 'up' | 'down' | 'stable';
  riskLevel: 'low' | 'medium' | 'high';
  confidence: number;
  predictedPrice: number;
  predictedChange: number;
  history: MaterialPricePoint[];
  supplyIndex: number;
  leadTime: number;
  leadTimeChange: number;
  topSuppliers: string[];
  region: string;
}

const generateHistory = (base: number, volatility: number, months: number = 12): MaterialPricePoint[] => {
  const data: MaterialPricePoint[] = [];
  let price = base * 0.85;
  const now = new Date();

  for (let i = months; i >= 0; i--) {
    const d = new Date(now);
    d.setMonth(d.getMonth() - i);
    const label = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    price = price + (Math.random() - 0.45) * volatility;
    price = Math.max(price, base * 0.6);
    data.push({ date: label, price: Math.round(price * 100) / 100 });
  }

  for (let i = 1; i <= 3; i++) {
    const d = new Date(now);
    d.setMonth(d.getMonth() + i);
    const label = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
    price = price + (Math.random() - 0.4) * volatility * 0.8;
    data.push({ date: label, predicted: Math.round(price * 100) / 100 } as MaterialPricePoint);
  }

  return data;
};

export const materials: Material[] = [
  {
    id: 'steel-structural',
    name: 'Structural Steel',
    unit: '$/ton',
    currentPrice: 1847,
    previousPrice: 1792,
    change: 55,
    changePercent: 3.07,
    trend: 'up',
    riskLevel: 'high',
    confidence: 87,
    predictedPrice: 1923,
    predictedChange: 4.11,
    history: generateHistory(1847, 80),
    supplyIndex: 62,
    leadTime: 14,
    leadTimeChange: 3,
    topSuppliers: ['Nucor Corp', 'US Steel', 'Steel Dynamics'],
    region: 'Midwest',
  },
  {
    id: 'concrete-ready',
    name: 'Ready-Mix Concrete',
    unit: '$/yd³',
    currentPrice: 167,
    previousPrice: 163,
    change: 4,
    changePercent: 2.45,
    trend: 'up',
    riskLevel: 'medium',
    confidence: 91,
    predictedPrice: 172,
    predictedChange: 2.99,
    history: generateHistory(167, 8),
    supplyIndex: 78,
    leadTime: 3,
    leadTimeChange: 0,
    topSuppliers: ['CEMEX', 'LafargeHolcim', 'Vulcan Materials'],
    region: 'National',
  },
  {
    id: 'lumber-framing',
    name: 'Framing Lumber',
    unit: '$/MBF',
    currentPrice: 489,
    previousPrice: 512,
    change: -23,
    changePercent: -4.49,
    trend: 'down',
    riskLevel: 'low',
    confidence: 83,
    predictedPrice: 461,
    predictedChange: -5.73,
    history: generateHistory(489, 35),
    supplyIndex: 85,
    leadTime: 7,
    leadTimeChange: -2,
    topSuppliers: ['Weyerhaeuser', 'West Fraser', 'Canfor'],
    region: 'Pacific NW',
  },
  {
    id: 'copper-wire',
    name: 'Copper Wiring',
    unit: '$/lb',
    currentPrice: 4.12,
    previousPrice: 3.98,
    change: 0.14,
    changePercent: 3.52,
    trend: 'up',
    riskLevel: 'high',
    confidence: 79,
    predictedPrice: 4.31,
    predictedChange: 4.61,
    history: generateHistory(4.12, 0.25),
    supplyIndex: 54,
    leadTime: 21,
    leadTimeChange: 5,
    topSuppliers: ['Southwire', 'Encore Wire', 'General Cable'],
    region: 'National',
  },
  {
    id: 'rebar',
    name: 'Rebar (#4)',
    unit: '$/ton',
    currentPrice: 892,
    previousPrice: 878,
    change: 14,
    changePercent: 1.59,
    trend: 'up',
    riskLevel: 'medium',
    confidence: 88,
    predictedPrice: 911,
    predictedChange: 2.13,
    history: generateHistory(892, 40),
    supplyIndex: 71,
    leadTime: 10,
    leadTimeChange: 1,
    topSuppliers: ['CMC', 'Nucor', 'Gerdau'],
    region: 'Southeast',
  },
  {
    id: 'drywall',
    name: 'Drywall (1/2")',
    unit: '$/sheet',
    currentPrice: 14.89,
    previousPrice: 15.12,
    change: -0.23,
    changePercent: -1.52,
    trend: 'down',
    riskLevel: 'low',
    confidence: 92,
    predictedPrice: 14.55,
    predictedChange: -2.28,
    history: generateHistory(14.89, 0.8),
    supplyIndex: 88,
    leadTime: 5,
    leadTimeChange: -1,
    topSuppliers: ['USG', 'National Gypsum', 'Georgia-Pacific'],
    region: 'National',
  },
  {
    id: 'pvc-pipe',
    name: 'PVC Pipe (4")',
    unit: '$/ft',
    currentPrice: 3.47,
    previousPrice: 3.39,
    change: 0.08,
    changePercent: 2.36,
    trend: 'up',
    riskLevel: 'medium',
    confidence: 85,
    predictedPrice: 3.58,
    predictedChange: 3.17,
    history: generateHistory(3.47, 0.18),
    supplyIndex: 73,
    leadTime: 8,
    leadTimeChange: 2,
    topSuppliers: ['Charlotte Pipe', 'JM Eagle', 'North American Pipe'],
    region: 'South',
  },
  {
    id: 'insulation',
    name: 'Fiberglass Insulation',
    unit: '$/sq ft',
    currentPrice: 0.92,
    previousPrice: 0.89,
    change: 0.03,
    changePercent: 3.37,
    trend: 'up',
    riskLevel: 'low',
    confidence: 90,
    predictedPrice: 0.95,
    predictedChange: 3.26,
    history: generateHistory(0.92, 0.05),
    supplyIndex: 81,
    leadTime: 6,
    leadTimeChange: 0,
    topSuppliers: ['Owens Corning', 'Johns Manville', 'Knauf'],
    region: 'National',
  },
];

export interface AlertItem {
  id: string;
  type: 'price_spike' | 'supply_disruption' | 'lead_time' | 'opportunity';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  material: string;
  timestamp: string;
  actionable: boolean;
}

export const alerts: AlertItem[] = [
  {
    id: '1',
    type: 'price_spike',
    severity: 'critical',
    title: 'Steel Price Surge Expected',
    description: 'AI model predicts 4.1% steel price increase over next 30 days due to tariff escalation and reduced imports from Asia.',
    material: 'Structural Steel',
    timestamp: '2 hours ago',
    actionable: true,
  },
  {
    id: '2',
    type: 'supply_disruption',
    severity: 'warning',
    title: 'Copper Supply Chain Disruption',
    description: 'Chilean mine output reduced by 12%. Lead times expected to increase from 21 to 28 days. Consider pre-ordering.',
    material: 'Copper Wiring',
    timestamp: '5 hours ago',
    actionable: true,
  },
  {
    id: '3',
    type: 'opportunity',
    severity: 'info',
    title: 'Lumber Prices Declining',
    description: 'Framing lumber down 4.5% this month. Canadian supply normalizing. Good window for bulk procurement.',
    material: 'Framing Lumber',
    timestamp: '1 day ago',
    actionable: true,
  },
  {
    id: '4',
    type: 'lead_time',
    severity: 'warning',
    title: 'PVC Lead Time Increase',
    description: 'PVC resin shortage causing 2-day lead time extension. Affects pipe and fittings deliveries in Southern region.',
    material: 'PVC Pipe (4")',
    timestamp: '1 day ago',
    actionable: false,
  },
  {
    id: '5',
    type: 'price_spike',
    severity: 'warning',
    title: 'Insulation Cost Pressure',
    description: 'Energy cost increases pushing fiberglass insulation prices up. 3.3% rise expected over next quarter.',
    material: 'Fiberglass Insulation',
    timestamp: '2 days ago',
    actionable: false,
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  type: string;
  budget: number;
  materialCost: number;
  riskScore: number;
  status: 'on-track' | 'at-risk' | 'delayed';
  savings: number;
  startDate: string;
  endDate: string;
  materials: { name: string; allocated: number; spent: number }[];
}

export const projects: ProjectItem[] = [
  {
    id: '1',
    name: 'Downtown Office Tower',
    location: 'Austin, TX',
    type: 'Commercial',
    budget: 45000000,
    materialCost: 18700000,
    riskScore: 72,
    status: 'at-risk',
    savings: 342000,
    startDate: 'Mar 2024',
    endDate: 'Dec 2025',
    materials: [
      { name: 'Steel', allocated: 8200000, spent: 5100000 },
      { name: 'Concrete', allocated: 4500000, spent: 2800000 },
      { name: 'Glass', allocated: 3200000, spent: 1600000 },
    ],
  },
  {
    id: '2',
    name: 'Riverside Residential Complex',
    location: 'Denver, CO',
    type: 'Residential',
    budget: 28000000,
    materialCost: 11200000,
    riskScore: 35,
    status: 'on-track',
    savings: 187000,
    startDate: 'Jun 2024',
    endDate: 'Aug 2025',
    materials: [
      { name: 'Lumber', allocated: 4800000, spent: 2900000 },
      { name: 'Concrete', allocated: 2800000, spent: 1500000 },
      { name: 'Drywall', allocated: 1200000, spent: 600000 },
    ],
  },
  {
    id: '3',
    name: 'Highway 101 Bridge Retrofit',
    location: 'San Jose, CA',
    type: 'Infrastructure',
    budget: 62000000,
    materialCost: 24800000,
    riskScore: 58,
    status: 'at-risk',
    savings: 521000,
    startDate: 'Jan 2024',
    endDate: 'Mar 2026',
    materials: [
      { name: 'Steel', allocated: 12400000, spent: 8200000 },
      { name: 'Concrete', allocated: 8600000, spent: 5100000 },
      { name: 'Rebar', allocated: 3800000, spent: 2400000 },
    ],
  },
  {
    id: '4',
    name: 'Sunnyvale Data Center',
    location: 'Phoenix, AZ',
    type: 'Industrial',
    budget: 95000000,
    materialCost: 38000000,
    riskScore: 24,
    status: 'on-track',
    savings: 890000,
    startDate: 'Sep 2024',
    endDate: 'Jun 2026',
    materials: [
      { name: 'Steel', allocated: 15200000, spent: 4600000 },
      { name: 'Copper', allocated: 8900000, spent: 2100000 },
      { name: 'Concrete', allocated: 6400000, spent: 1800000 },
    ],
  },
];