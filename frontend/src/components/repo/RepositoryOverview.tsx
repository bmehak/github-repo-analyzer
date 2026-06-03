'use client';

import Card from '@/components/ui/Card';
import { ShieldCheck, Flame, Users2, Sparkles } from 'lucide-react';
import { RepoAnalysis } from '@/types/repo';

interface Props {
  data: RepoAnalysis;
}

const formatPercent = (value: number) => `${value.toFixed(1)}%`;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const daysSince = (isoString?: string) => {
  if (!isoString) return null;

  return Math.max(0, Math.floor((Date.now() - new Date(isoString).getTime()) / 86400000));
};

const getScoreBand = (score: number) => {
  if (score >= 85) return { label: 'Excellent', tone: 'text-brand-green' };
  if (score >= 70) return { label: 'Strong', tone: 'text-brand-accent' };
  if (score >= 55) return { label: 'Stable', tone: 'text-brand-orange' };
  return { label: 'Needs work', tone: 'text-red-400' };
};

const RepositoryOverview = ({ data }: Props) => {
  const freshnessDays = daysSince(data.pushedAt);
  const languageEntries = Object.entries(data.languages || {}).sort((a, b) => b[1] - a[1]);
  const totalLanguageBytes = languageEntries.reduce((sum, [, bytes]) => sum + bytes, 0);
  const topLanguage = languageEntries[0];
  const topLanguagePercent = topLanguage && totalLanguageBytes > 0
    ? (topLanguage[1] / totalLanguageBytes) * 100
    : 0;

  const activeWeeks = data.commitActivity.filter((week) => week.total > 0).length;
  const dependencyCount = Object.keys(data.dependencies || {}).length;
  const devDependencyCount = Object.keys(data.devDependencies || {}).length;
  const totalDependencies = dependencyCount + devDependencyCount;

  const contributorTotals = data.contributors.reduce((sum, contributor) => sum + contributor.contributions, 0);
  const topContributorShare = contributorTotals > 0 && data.contributors[0]
    ? (data.contributors[0].contributions / contributorTotals) * 100
    : 0;

  const activityScore = data.commitActivity.length > 0
    ? Math.min(100, (activeWeeks / data.commitActivity.length) * 100)
    : 40;
  const freshnessScore = freshnessDays === null
    ? 50
    : freshnessDays <= 7
      ? 100
      : freshnessDays <= 30
        ? 86
        : freshnessDays <= 90
          ? 68
          : freshnessDays <= 180
            ? 52
            : freshnessDays <= 365
              ? 38
              : 24;
  const balanceScore = topLanguagePercent > 0 ? Math.max(0, 100 - topLanguagePercent) : 60;
  const collaborationScore = contributorTotals > 0 ? Math.max(0, 100 - topContributorShare) : 60;
  const completenessScore = [data.description, data.topics.length > 0, totalDependencies > 0, data.fileTree.length > 0]
    .reduce((sum, value) => sum + (value ? 25 : 0), 0);

  const healthScore = Math.round(
    activityScore * 0.24 +
    freshnessScore * 0.26 +
    balanceScore * 0.18 +
    collaborationScore * 0.18 +
    completenessScore * 0.14
  );

  const scoreBand = getScoreBand(healthScore);
  const scoreAngle = clamp(healthScore, 0, 100) * 3.6;

  const signals = [
    { label: 'Activity', value: activityScore, color: 'bg-brand-accent' },
    { label: 'Community', value: collaborationScore, color: 'bg-brand-green' },
    { label: 'Freshness', value: freshnessScore, color: 'bg-brand-purple' },
    { label: 'Balance', value: balanceScore, color: 'bg-brand-orange' },
  ];

  return (
    <Card
      title="Repository Health"
      titleIcon={<ShieldCheck size={14} className="text-brand-accent" />}
      badge={<span className="text-xs text-brand-muted">A quick quality read from repository metadata</span>}
    >
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border border-brand-border bg-brand-bg/50 p-5 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-sm font-semibold text-brand-text">Health score</p>
              <p className="text-xs text-brand-muted">A blended view of freshness, activity and balance</p>
            </div>
            <span className={`badge bg-brand-accent/10 ${scoreBand.tone}`}>{scoreBand.label}</span>
          </div>

          <div className="flex items-center gap-5">
            <div
              className="relative flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(rgb(var(--color-brand-accent)) ${scoreAngle}deg, rgb(var(--color-brand-border)) 0deg)`,
              }}
            >
              <div className="flex h-[calc(100%-18px)] w-[calc(100%-18px)] items-center justify-center rounded-full border border-brand-border bg-brand-surface">
                <div className="text-center">
                  <p className="text-4xl font-bold text-brand-text">{healthScore}</p>
                  <p className="text-xs uppercase tracking-wider text-brand-muted">Score</p>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <p className="text-sm text-brand-muted leading-relaxed">
                {scoreBand.label} overall. The score rewards recent pushes,
                steady activity, balanced language usage, and a healthy contribution spread.
              </p>

              <div className="space-y-2">
                {signals.map(({ label, value, color }) => (
                  <div key={label}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-brand-muted">{label}</span>
                      <span className="text-brand-text font-medium">{formatPercent(value)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-brand-border overflow-hidden">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="badge bg-brand-surface text-brand-text border border-brand-border">
              {data.contributors.length} contributors
            </span>
            <span className="badge bg-brand-surface text-brand-text border border-brand-border">
              {activeWeeks} active commit weeks
            </span>
            <span className="badge bg-brand-surface text-brand-text border border-brand-border">
              {data.topics.length} topics
            </span>
            <span className="badge bg-brand-surface text-brand-text border border-brand-border">
              {data.defaultBranch}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-brand-border bg-brand-bg/40 p-4">
            <p className="text-[11px] uppercase tracking-wider text-brand-muted mb-1">Language concentration</p>
            <p className="text-lg font-semibold text-brand-text">{topLanguage ? topLanguage[0] : 'Unknown'}</p>
            <p className="text-sm text-brand-muted">{formatPercent(topLanguagePercent)} of detected language bytes</p>
          </div>
          <div className="rounded-xl border border-brand-border bg-brand-bg/40 p-4">
            <p className="text-[11px] uppercase tracking-wider text-brand-muted mb-1">Contribution spread</p>
            <p className="text-lg font-semibold text-brand-text">{formatPercent(topContributorShare)}</p>
            <p className="text-sm text-brand-muted">Held by the top contributor</p>
          </div>
          <div className="rounded-xl border border-brand-border bg-brand-bg/40 p-4">
            <p className="text-[11px] uppercase tracking-wider text-brand-muted mb-1">Package footprint</p>
            <p className="text-lg font-semibold text-brand-text">{totalDependencies}</p>
            <p className="text-sm text-brand-muted">Dependencies and dev dependencies</p>
          </div>
          <div className="rounded-xl border border-brand-border bg-brand-bg/40 p-4">
            <p className="text-[11px] uppercase tracking-wider text-brand-muted mb-1">Freshness</p>
            <p className="text-lg font-semibold text-brand-text">{freshnessDays !== null ? `${freshnessDays}d` : 'Unknown'}</p>
            <p className="text-sm text-brand-muted">Since the last push</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RepositoryOverview;
