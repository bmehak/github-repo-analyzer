'use client'; 

import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import Card from '@/components/ui/Card';
import { Code2 } from 'lucide-react';

interface Props {
  languages: Record<string, number>;
}

const COLORS = [
  'rgb(var(--color-brand-accent))',
  'rgb(var(--color-brand-green))',
  'rgb(var(--color-brand-purple))',
  'rgb(var(--color-brand-orange))',
  'rgb(var(--color-brand-muted))',
  'rgb(var(--color-brand-accent))',
  'rgb(var(--color-brand-green))',
  'rgb(var(--color-brand-purple))',
];

const LanguageChart = ({ languages }: Props) => {

  const total = Object.values(languages).reduce((sum, v) => sum + v, 0);

  const chartData = Object.entries(languages)
    .sort((a, b) => b[1] - a[1]) 
    .map(([name, bytes]) => ({
      name,
      bytes,

      percent: ((bytes / total) * 100).toFixed(1),
    }));

  if (chartData.length === 0) {
    return (
      <Card title="Languages" titleIcon={<Code2 size={14} className="text-brand-accent" />}>
        <p className="text-brand-muted text-sm">No language data available.</p>
      </Card>
    );
  }

  return (
    <Card title="Languages" titleIcon={<Code2 size={14} className="text-brand-accent" />}>
      {}
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}   
            outerRadius={85}
            paddingAngle={2}
            dataKey="bytes"
          >
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [
              `${((Number(value) / total) * 100).toFixed(1)}%`,
              name,
            ]}
            contentStyle={{
              backgroundColor: 'rgb(var(--color-brand-surface))',
              border: '1px solid rgb(var(--color-brand-border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
            labelStyle={{ color: 'rgb(var(--color-brand-text))' }}
          />
          <Legend
            formatter={(value) => (
              <span style={{ color: 'rgb(var(--color-brand-muted))', fontSize: '12px' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {}
      <div className="mt-2 space-y-2">
        {chartData.slice(0, 5).map(({ name, percent }, index) => (
          <div key={name} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-brand-text w-24 truncate">{name}</span>
            <div className="flex-1 bg-brand-border rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${percent}%`,
                  backgroundColor: COLORS[index % COLORS.length],
                }}
              />
            </div>
            <span className="text-brand-muted w-10 text-right">{percent}%</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default LanguageChart;