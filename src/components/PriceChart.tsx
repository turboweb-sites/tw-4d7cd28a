import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { MaterialPricePoint } from '../data/materials';

interface PriceChartProps {
  data: MaterialPricePoint[];
  title: string;
  color?: string;
  height?: number;
}

export default function PriceChart({ data, title, color = '#3b82f6', height = 300 }: PriceChartProps) {
  const lastActualIndex = data.findIndex(d => d.predicted !== undefined) - 1;
  const lastActualDate = lastActualIndex >= 0 ? data[lastActualIndex].date : undefined;

  const gradId = `grad-${(title || 'default').replace(/\s/g, '-')}`;
  const gradPredId = `grad-pred-${(title || 'default').replace(/\s/g, '-')}`;

  return (
    <div>
      {title && <h3 className="text-sm font-medium text-slate-300 mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
            <linearGradient id={gradPredId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#334155' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 11 }}
            axisLine={{ stroke: '#334155' }}
            tickLine={false}
            width={60}
          />
          <Tooltip
            contentStyle={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#e2e8f0',
              fontSize: '12px',
            }}
          />
          {lastActualDate && (
            <ReferenceLine
              x={lastActualDate}
              stroke="#475569"
              strokeDasharray="4 4"
              label={{ value: 'Forecast →', fill: '#94a3b8', fontSize: 11 }}
            />
          )}
          <Area
            type="monotone"
            dataKey="price"
            stroke={color}
            fill={`url(#${gradId})`}
            strokeWidth={2}
            dot={false}
            connectNulls={false}
          />
          <Area
            type="monotone"
            dataKey="predicted"
            stroke="#22c55e"
            fill={`url(#${gradPredId})`}
            strokeWidth={2}
            strokeDasharray="6 3"
            dot={false}
            connectNulls={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}