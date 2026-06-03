'use client';

import Card from '@/components/ui/Card';
import { CalendarRange, Clock3, GitCommitHorizontal, Rocket } from 'lucide-react';
import { RepoAnalysis } from '@/types/repo';

interface Props {
  data: RepoAnalysis;
  analyzedAt: string;
}

const formatDate = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Unknown';
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const RepoTimeline = ({ data, analyzedAt }: Props) => {
  const createdDate = formatDate(data.createdAt_github);
  const pushedDate = formatDate(data.pushedAt);
  const analyzedDate = formatDate(analyzedAt);
  const ageDays = Math.max(0, Math.round((Date.now() - new Date(data.createdAt_github).getTime()) / 86400000));
  const freshnessDays = Math.max(0, Math.round((Date.now() - new Date(data.pushedAt).getTime()) / 86400000));

  const items = [
    {
      label: 'Created',
      value: createdDate,
      hint: `${ageDays} days old`,
      icon: Rocket,
      accent: 'text-brand-accent',
    },
    {
      label: 'Last push',
      value: pushedDate,
      hint: `${freshnessDays} days ago`,
      icon: GitCommitHorizontal,
      accent: 'text-brand-purple',
    },
    {
      label: 'Analyzed',
      value: analyzedDate,
      hint: 'Indexed locally',
      icon: Clock3,
      accent: 'text-brand-green',
    },
  ];

  return (
    <Card
      title="Repo Timeline"
      titleIcon={<CalendarRange size={14} className="text-brand-accent" />}
      badge={<span className="text-xs text-brand-muted">Lifecycle and freshness at a glance</span>}
    >
      <div className="rounded-2xl border border-brand-border bg-brand-bg/40 p-5">
        <div className="relative pl-5">
          <div className="absolute left-[9px] top-0 bottom-0 w-px bg-gradient-to-b from-brand-accent via-brand-purple to-brand-green opacity-40" />

          <div className="space-y-5">
            {items.map(({ label, value, hint, icon: Icon, accent }) => (
              <div key={label} className="relative flex items-start gap-4">
                <div className="absolute left-[-1px] top-1.5 h-4 w-4 rounded-full border-2 border-brand-surface bg-brand-accent shadow-[0_0_0_4px_rgba(88,166,255,0.12)]" />
                <div className="ml-5 flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-brand-surface">
                  <Icon size={15} className={accent} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-brand-text">{label}</p>
                    <span className="text-xs text-brand-muted">{hint}</span>
                  </div>
                  <p className="text-sm text-brand-muted mt-1">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RepoTimeline;