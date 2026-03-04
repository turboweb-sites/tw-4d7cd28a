import { useState } from 'react';
import { TrendingUp, Filter } from 'lucide-react';
import Header from '../components/Header';
import PriceChart from '../components/PriceChart';
import MaterialsTable from '../components/MaterialsTable';
import { materials } from '../data/materials';

export default function PriceForecast() {
  const [selectedId, setSelectedId] = useState('steel-structural');
  const selected = materials.find(m => m.id === selectedId) || materials[0];

  return (
    <div>
      <Header title="Price Forecast" subtitle="AI-powered material price predictions" />
      <div className="p-6 space-y-6">
        {/* Chart */}
        <div className="glass rounded-xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">{selected.name}</h3>
              <p className="text-sm text-slate-400">
                Current: <span className="text-white font-medium">${selected.currentPrice.toLocaleString()}</span> {selected.unit}
                &nbsp;·&nbsp;AI Forecast: <span className="text-blue-400 font-medium">${selected.predictedPrice.toLocaleString()}</span>
                &nbsp;·&nbsp;Confidence: <span className="text-emerald-400 font-medium">{selected.confidence}%</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              {['1M', '3M', '6M', '1Y'].map(p => (
                <button
                  key={p}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <PriceChart data={selected.history} title="" height={350} />
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass rounded-xl p-5">
            <h4 className="text-sm font-medium text-slate-400 mb-3">Supply Details</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Supply Index</span>
                <span className="text-sm font-medium text-white">{selected.supplyIndex}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Lead Time</span>
                <span className="text-sm font-medium text-white">{selected.leadTime} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Lead Time Δ</span>
                <span className={`text-sm font-medium ${selected.leadTimeChange > 0 ? 'text-red-400' : selected.leadTimeChange < 0 ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {selected.leadTimeChange > 0 ? '+' : ''}{selected.leadTimeChange} days
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Region</span>
                <span className="text-sm font-medium text-white">{selected.region}</span>
              </div>
            </div>
          </div>
          <div className="glass rounded-xl p-5">
            <h4 className="text-sm font-medium text-slate-400 mb-3">Top Suppliers</h4>
            <div className="space-y-2">
              {selected.topSuppliers.map((s, i) => (
                <div key={s} className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/30">
                  <span className="text-xs text-slate-500 w-5">#{i + 1}</span>
                  <span className="text-sm text-white">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-xl p-5">
            <h4 className="text-sm font-medium text-slate-400 mb-3">AI Insights</h4>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-xs text-blue-300">
                  Model predicts {selected.predictedChange > 0 ? 'an increase' : 'a decrease'} of {Math.abs(selected.predictedChange)}% over the next 30 days based on supply-demand analysis, seasonal patterns, and macroeconomic indicators.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/30">
                <p className="text-xs text-slate-400">
                  <span className="text-white font-medium">Recommendation:</span>{' '}
                  {selected.predictedChange > 2 ? 'Consider pre-ordering to lock in current prices.' :
                   selected.predictedChange < -2 ? 'Defer purchases if timeline allows — prices expected to drop.' :
                   'Market is relatively stable. Proceed with normal procurement.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full table */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-400" />
              All Materials
            </h3>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 transition-all">
              <Filter size={14} /> Filter
            </button>
          </div>
          <MaterialsTable onSelect={setSelectedId} />
        </div>
      </div>
    </div>
  );
}