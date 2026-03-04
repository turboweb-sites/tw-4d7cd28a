import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { materials } from '../data/materials';

interface MaterialsTableProps {
  onSelect?: (id: string) => void;
  limit?: number;
}

export default function MaterialsTable({ onSelect, limit }: MaterialsTableProps) {
  const items = limit ? materials.slice(0, limit) : materials;

  const riskBadge = (level: string) => {
    switch (level) {
      case 'high':
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-500/15 text-red-400 border border-red-500/20">
            <AlertTriangle size={12} /> High
          </span>
        );
      case 'medium':
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/15 text-amber-400 border border-amber-500/20">
            <Clock size={12} /> Medium
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
            <CheckCircle size={12} /> Low
          </span>
        );
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-700/50">
            <th className="text-left text-xs font-medium text-slate-400 pb-3 pl-4">Material</th>
            <th className="text-right text-xs font-medium text-slate-400 pb-3">Price</th>
            <th className="text-right text-xs font-medium text-slate-400 pb-3">Change</th>
            <th className="text-center text-xs font-medium text-slate-400 pb-3">Risk</th>
            <th className="text-right text-xs font-medium text-slate-400 pb-3">AI Forecast</th>
            <th className="text-right text-xs font-medium text-slate-400 pb-3">Confidence</th>
            <th className="text-right text-xs font-medium text-slate-400 pb-3 pr-4">Supply</th>
          </tr>
        </thead>
        <tbody>
          {items.map((m) => (
            <tr
              key={m.id}
              onClick={() => onSelect?.(m.id)}
              className="border-b border-slate-800/30 hover:bg-slate-800/30 cursor-pointer transition-colors"
            >
              <td className="py-3 pl-4">
                <div>
                  <p className="text-sm font-medium text-white">{m.name}</p>
                  <p className="text-xs text-slate-500">{m.unit}</p>
                </div>
              </td>
              <td className="py-3 text-right">
                <span className="text-sm font-semibold text-white">
                  ${m.currentPrice.toLocaleString()}
                </span>
              </td>
              <td className="py-3 text-right">
                <div className="flex items-center justify-end gap-1">
                  {m.trend === 'up' ? (
                    <TrendingUp size={14} className="text-red-400" />
                  ) : m.trend === 'down' ? (
                    <TrendingDown size={14} className="text-emerald-400" />
                  ) : (
                    <Minus size={14} className="text-slate-400" />
                  )}
                  <span className={`text-sm font-medium ${
                    m.changePercent > 0 ? 'text-red-400' : m.changePercent < 0 ? 'text-emerald-400' : 'text-slate-400'
                  }`}>
                    {m.changePercent > 0 ? '+' : ''}{m.changePercent.toFixed(2)}%
                  </span>
                </div>
              </td>
              <td className="py-3 text-center">{riskBadge(m.riskLevel)}</td>
              <td className="py-3 text-right">
                <div>
                  <span className="text-sm font-medium text-blue-400">
                    ${m.predictedPrice.toLocaleString()}
                  </span>
                  <p className={`text-xs ${m.predictedChange > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    {m.predictedChange > 0 ? '+' : ''}{m.predictedChange.toFixed(1)}%
                  </p>
                </div>
              </td>
              <td className="py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"
                      style={{ width: `${m.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 w-8 text-right">{m.confidence}%</span>
                </div>
              </td>
              <td className="py-3 pr-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        m.supplyIndex >= 75 ? 'bg-emerald-400' :
                        m.supplyIndex >= 60 ? 'bg-amber-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${m.supplyIndex}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 w-8 text-right">{m.supplyIndex}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}