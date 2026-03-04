import { AlertTriangle, TrendingUp, Package, Clock, Lightbulb, ArrowRight } from 'lucide-react';
import { AlertItem } from '../data/materials';

interface AlertsListProps {
  alerts: AlertItem[];
  limit?: number;
}

export default function AlertsList({ alerts: items, limit }: AlertsListProps) {
  const list = limit ? items.slice(0, limit) : items;

  const icon = (type: string) => {
    switch (type) {
      case 'price_spike': return <TrendingUp size={16} />;
      case 'supply_disruption': return <Package size={16} />;
      case 'lead_time': return <Clock size={16} />;
      case 'opportunity': return <Lightbulb size={16} />;
      default: return <AlertTriangle size={16} />;
    }
  };

  const severityColor = (sev: string) => {
    switch (sev) {
      case 'critical': return 'border-red-500/40 bg-red-500/5';
      case 'warning': return 'border-amber-500/40 bg-amber-500/5';
      default: return 'border-blue-500/40 bg-blue-500/5';
    }
  };

  const iconColor = (sev: string) => {
    switch (sev) {
      case 'critical': return 'text-red-400 bg-red-500/15';
      case 'warning': return 'text-amber-400 bg-amber-500/15';
      default: return 'text-blue-400 bg-blue-500/15';
    }
  };

  return (
    <div className="space-y-3">
      {list.map((alert) => (
        <div
          key={alert.id}
          className={`rounded-lg border p-4 transition-all hover:scale-[1.01] ${severityColor(alert.severity)}`}
        >
          <div className="flex gap-3">
            <div className={`p-2 rounded-lg h-fit ${iconColor(alert.severity)}`}>
              {icon(alert.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-sm font-semibold text-white">{alert.title}</h4>
                <span className="text-[10px] text-slate-500 whitespace-nowrap">{alert.timestamp}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-2">{alert.description}</p>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-500 px-2 py-0.5 rounded bg-slate-800/50">{alert.material}</span>
                {alert.actionable && (
                  <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors">
                    Take Action <ArrowRight size={12} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}