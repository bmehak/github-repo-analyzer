import { Star, GitFork, AlertCircle, Users } from 'lucide-react';
import { RepoAnalysis } from '@/types/repo';
import { formatNumber } from '@/components/ui/StatBadge';

interface Props { data: RepoAnalysis }

const StatsGrid = ({ data }: Props) => {
  const stats = [
    {
      label: 'Stars',
      value: data.stars,
      icon: Star,
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
    },
    {
      label: 'Forks',
      value: data.forks,
      icon: GitFork,
      color: 'text-brand-accent',
      bg: 'bg-brand-accent/10',
    },
    {
      label: 'Open Issues',
      value: data.openIssues,
      icon: AlertCircle,
      color: 'text-brand-orange',
      bg: 'bg-brand-orange/10',
    },
    {
      label: 'Contributors',
      value: data.contributors.length,
      icon: Users,
      color: 'text-brand-purple',
      bg: 'bg-brand-purple/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
      {stats.map(({ label, value, icon: Icon, color, bg }) => (
        <div key={label} className="card hover:border-brand-accent/30 transition-colors">
          <div className={`inline-flex p-2 rounded-lg ${bg} mb-3`}>
            <Icon size={18} className={color} />
          </div>
          <p className="text-2xl font-bold text-brand-text">{formatNumber(value)}</p>
          <p className="text-xs text-brand-muted mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;