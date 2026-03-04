import React from 'react';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';

interface StatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconColor: string;
  format?: 'number' | 'currency' | 'percent';
  decimals?: number;
}

export default function StatCard({
  title, value, prefix = '', suffix = '', change, changeLabel,
  icon: Icon, iconColor, format = 'number', decimals = 0,
}: StatCardProps) {
  const animated = useAnimatedNumber(value);

  const formatValue = (v: number) => {
    if (format === 'currency') {
      if (v >= 1000000) return `${prefix}${(v / 1000000).toFixed(1)}M${suffix}`;
      if (v >= 1000) return `${prefix}${(v / 1000).toFixed(0)}K${suffix}`;
      return `${prefix}${v.toFixed(decimals)}${suffix}`;
    }
    if (format === 'percent') return `${v.toFixed(decimals)}%`;
    return `${prefix}${v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${suffix}`;
  };

  return (
    <div className="glass rounded-xl p-5 hover:border-slate-600/50 transition-all group">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-slate-400 font-medium">{title}</p>
        <div className={`p-2 rounded-lg ${iconColor} bg-opacity-10 group-hover:scale-110 transition-transform`}>
          <Icon size={18} className={iconColor.replace('bg-', 'text-')} />
        </div>
      </div>
      <p className="text-2xl font-bold text-white mb-1">{formatValue(animated)}</p>
      {change !== undefined && (
        <div className="flex items-center gap-1">
          {change > 0 ? (
            <TrendingUp size={14} className="text-emerald-400" />
          ) : change < 0 ? (
            <TrendingDown size={14} className="text-red-400" />
          ) : (
            <Minus size={14} className="text-slate-400" />
          )}
          <span className={`text-xs font-medium ${
            change > 0 ? 'text-emerald-400' : change < 0 ? 'text-red-400' : 'text-slate-400'
          }`}>
            {change > 0 ? '+' : ''}{change.toFixed(1)}%
          </span>
          {changeLabel && <span className="text-xs text-slate-500 ml-1">{changeLabel}</span>}
        </div>
      )}
    </div>
  );
}