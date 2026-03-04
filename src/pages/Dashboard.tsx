import {
  DollarSign, Package, AlertTriangle, TrendingDown, Zap, ArrowRight,
  BarChart3, Shield,
} from 'lucide-react';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import MaterialsTable from '../components/MaterialsTable';
import PriceChart from '../components/PriceChart';
import AlertsList from '../components/AlertsList';
import { materials, alerts, projects } from '../data/materials';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const steel = materials.find(m => m.id === 'steel-structural')!;

  return (
    <div>
      <Header title="Command Center" subtitle="Real-time construction supply chain intelligence" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Material Cost Index"
            value={247.3}
            icon={DollarSign}
            iconColor="bg-blue-500"
            change={2.8}
            changeLabel="vs last month"
            decimals={1}
          />
          <StatCard
            title="Supply Chain Health"
            value={74}
            suffix="%"
            icon={Package}
            iconColor="bg-emerald-500"
            change={-3.2}
            changeLabel="supply index"
            format="number"
          />
          <StatCard
            title="Active Risk Alerts"
            value={5}
            icon={AlertTriangle}
            iconColor="bg-amber-500"
            change={2}
            changeLabel="new this week"
          />
          <StatCard
            title="Projected Savings"
            value={1940000}
            icon={TrendingDown}
            iconColor="bg-purple-500"
            change={12.5}
            changeLabel="optimization"
            format="currency"
            prefix="$"
          />
        </div>

        {/* Chart + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Steel Price Trend & AI Forecast</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <span className="w-3 h-0.5 bg-blue-500 rounded"></span> Actual
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <span className="w-3 h-0.5 bg-emerald-400 rounded"></span> Predicted
                </span>
              </div>
            </div>
            <PriceChart data={steel.history} title="" height={280} />
          </div>

          <div className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <AlertTriangle size={16} className="text-amber-400" />
                Active Alerts
              </h3>
              <button
                onClick={() => onNavigate('alerts')}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                View All <ArrowRight size={12} />
              </button>
            </div>
            <AlertsList alerts={alerts} limit={3} />
          </div>
        </div>

        {/* Materials Table */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <BarChart3 size={16} className="text-blue-400" />
              Material Price Monitor
            </h3>
            <button
              onClick={() => onNavigate('prices')}
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              Full Analysis <ArrowRight size={12} />
            </button>
          </div>
          <MaterialsTable limit={6} onSelect={() => onNavigate('prices')} />
        </div>

        {/* Projects Overview */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Shield size={16} className="text-emerald-400" />
              Project Risk Overview
            </h3>
            <button
              onClick={() => onNavigate('projects')}
              className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              All Projects <ArrowRight size={12} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {projects.map((p) => (
              <div
                key={p.id}
                className="rounded-lg border border-slate-700/40 p-4 hover:border-slate-600/60 transition-all cursor-pointer bg-slate-800/20"
                onClick={() => onNavigate('projects')}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white">{p.name}</h4>
                    <p className="text-xs text-slate-500">{p.location}</p>
                  </div>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    p.status === 'on-track'
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : p.status === 'at-risk'
                      ? 'bg-amber-500/15 text-amber-400'
                      : 'bg-red-500/15 text-red-400'
                  }`}>
                    {p.status === 'on-track' ? 'On Track' : p.status === 'at-risk' ? 'At Risk' : 'Delayed'}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Risk Score</span>
                    <span className={`font-medium ${
                      p.riskScore >= 60 ? 'text-red-400' : p.riskScore >= 40 ? 'text-amber-400' : 'text-emerald-400'
                    }`}>{p.riskScore}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        p.riskScore >= 60 ? 'bg-red-400' : p.riskScore >= 40 ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${p.riskScore}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">AI Savings</span>
                    <span className="font-medium text-emerald-400">${(p.savings / 1000).toFixed(0)}K</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}