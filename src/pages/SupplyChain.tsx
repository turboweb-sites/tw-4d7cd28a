import {
  Package, Truck, Clock, AlertTriangle, TrendingUp, TrendingDown, MapPin,
} from 'lucide-react';
import Header from '../components/Header';
import { materials } from '../data/materials';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

export default function SupplyChain() {
  const supplyData = materials.map(m => ({
    name: m.name.split(' ')[0],
    supply: m.supplyIndex,
    leadTime: m.leadTime,
  }));

  const barColors = (val: number) =>
    val >= 80 ? '#22c55e' : val >= 65 ? '#eab308' : val >= 50 ? '#f97316' : '#ef4444';

  return (
    <div>
      <Header title="Supply Chain Monitor" subtitle="Track logistics, lead times, and supplier health" />
      <div className="p-6 space-y-6">
        {/* Overview cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Package size={18} className="text-blue-400" />
              <span className="text-sm text-slate-400">Avg Supply Index</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {Math.round(materials.reduce((s, m) => s + m.supplyIndex, 0) / materials.length)}%
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={18} className="text-amber-400" />
              <span className="text-sm text-slate-400">Avg Lead Time</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {Math.round(materials.reduce((s, m) => s + m.leadTime, 0) / materials.length)} days
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={18} className="text-red-400" />
              <span className="text-sm text-slate-400">At-Risk Materials</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {materials.filter(m => m.riskLevel === 'high').length}
            </p>
          </div>
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-2 mb-2">
              <Truck size={18} className="text-emerald-400" />
              <span className="text-sm text-slate-400">Active Suppliers</span>
            </div>
            <p className="text-2xl font-bold text-white">24</p>
          </div>
        </div>

        {/* Supply Index Chart */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Supply Index by Material</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={supplyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#334155' }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#334155' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  background: '#1e293b', border: '1px solid #334155',
                  borderRadius: '8px', color: '#e2e8f0', fontSize: '12px',
                }}
              />
              <Bar dataKey="supply" radius={[4, 4, 0, 0]}>
                {supplyData.map((entry, i) => (
                  <Cell key={i} fill={barColors(entry.supply)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Material Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {materials.map((m) => (
            <div key={m.id} className="glass rounded-xl p-4 hover:border-slate-600/50 transition-all">
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-sm font-semibold text-white">{m.name}</h4>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  m.riskLevel === 'high' ? 'bg-red-500/15 text-red-400' :
                  m.riskLevel === 'medium' ? 'bg-amber-500/15 text-amber-400' :
                  'bg-emerald-500/15 text-emerald-400'
                }`}>
                  {m.riskLevel}
                </span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-1"><Package size={12} /> Supply</span>
                  <span className="text-white font-medium">{m.supplyIndex}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-700 rounded-full">
                  <div
                    className={`h-full rounded-full ${
                      m.supplyIndex >= 75 ? 'bg-emerald-400' : m.supplyIndex >= 60 ? 'bg-amber-400' : 'bg-red-400'
                    }`}
                    style={{ width: `${m.supplyIndex}%` }}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-1"><Clock size={12} /> Lead Time</span>
                  <span className="text-white font-medium">{m.leadTime}d</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 flex items-center gap-1"><MapPin size={12} /> Region</span>
                  <span className="text-white">{m.region}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Lead Time Δ</span>
                  <span className={`font-medium flex items-center gap-0.5 ${
                    m.leadTimeChange > 0 ? 'text-red-400' : m.leadTimeChange < 0 ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    {m.leadTimeChange > 0 ? <TrendingUp size={12} /> : m.leadTimeChange < 0 ? <TrendingDown size={12} /> : null}
                    {m.leadTimeChange > 0 ? '+' : ''}{m.leadTimeChange}d
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}