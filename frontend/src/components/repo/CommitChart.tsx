'use client';

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import Card from '@/components/ui/Card';
import { GitCommit } from 'lucide-react';
import { CommitWeek } from '@/types/repo';

interface Props { commitActivity: CommitWeek[] }

const CommitChart = ({ commitActivity }: Props) => {

  const chartData = commitActivity.map((week) => ({

    week: new Date(week.week * 1000).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    commits: week.total,
  }));

  const totalCommits = commitActivity.reduce((sum, w) => sum + w.total, 0);
  const maxWeek = Math.max(...commitActivity.map((w) => w.total));

  if (commitActivity.length === 0) {
    return (
      <Card title="Commit Activity" titleIcon={<GitCommit size={14} className="text-brand-accent" />}>
        <p className="text-brand-muted text-sm">No commit data available yet.</p>
      </Card>
    );
  }

  return (
    <Card
      title="Commit Activity"
      titleIcon={<GitCommit size={14} className="text-brand-accent" />}
      badge={
        <span className="text-xs text-brand-muted">
          {totalCommits} commits Â· last 26 weeks
        </span>
      }
    >
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
              stroke="rgb(var(--color-brand-border))"
            vertical={false}  
          />
          <XAxis
            dataKey="week"
              tick={{ fill: 'rgb(var(--color-brand-muted))', fontSize: 10 }}

            tickFormatter={(_, index) => (index % 4 === 0 ? chartData[index]?.week : '')}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
              tick={{ fill: 'rgb(var(--color-brand-muted))', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            allowDecimals={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(88, 166, 255, 0.05)' }}
            contentStyle={{
                backgroundColor: 'rgb(var(--color-brand-surface))',
                border: '1px solid rgb(var(--color-brand-border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
              labelStyle={{ color: 'rgb(var(--color-brand-text))' }}
            formatter={(value) => [`${value}`, 'Commits']}
          />
          <Bar
            dataKey="commits"
              fill="rgb(var(--color-brand-accent))"
            radius={[3, 3, 0, 0]} 
            maxBarSize={16}
          />
        </BarChart>
      </ResponsiveContainer>

      {}
      <p className="mt-2 text-xs text-brand-muted">
        Peak week: <span className="text-brand-text font-medium">{maxWeek} commits</span>
      </p>
    </Card>
  );
};

export default CommitChart;