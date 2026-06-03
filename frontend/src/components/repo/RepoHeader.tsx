import { ExternalLink, Star, GitFork, AlertCircle, Eye, Clock } from 'lucide-react';
import { RepoAnalysis } from '@/types/repo';
import { formatNumber } from '@/components/ui/StatBadge';

interface Props {
  data: RepoAnalysis;
  fromCache: boolean;
  analyzedAt: string;
}

const timeAgo = (isoString: string): string => {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const RepoHeader = ({ data, fromCache, analyzedAt }: Props) => {
  return (
    <div className="card mb-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex-1">

          {}
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-brand-text">
              {data.owner}
              <span className="text-brand-muted">/</span>
              {data.repoName}
            </h1>
            <a
              href={data.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-muted hover:text-brand-accent transition-colors"
              title="Open on GitHub"
            >
              <ExternalLink size={16} />
            </a>
          </div>

          {}
          {data.description && (
            <p className="mt-1 text-brand-muted text-sm leading-relaxed max-w-2xl">
              {data.description}
            </p>
          )}

          {}
          {data.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {data.topics.map((topic) => (
                <span key={topic} className="badge bg-brand-accent/10 text-brand-accent">
                  {topic}
                </span>
              ))}
            </div>
          )}

          {}
          <div className="flex flex-wrap gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1 text-brand-muted">
              <Star size={14} className="text-yellow-400" />
              <span className="text-brand-text font-medium">{formatNumber(data.stars)}</span> stars
            </span>
            <span className="flex items-center gap-1 text-brand-muted">
              <GitFork size={14} className="text-brand-accent" />
              <span className="text-brand-text font-medium">{formatNumber(data.forks)}</span> forks
            </span>
            <span className="flex items-center gap-1 text-brand-muted">
              <AlertCircle size={14} className="text-brand-orange" />
              <span className="text-brand-text font-medium">{formatNumber(data.openIssues)}</span> issues
            </span>
            <span className="flex items-center gap-1 text-brand-muted">
              <Eye size={14} className="text-brand-purple" />
              <span className="text-brand-text font-medium">{formatNumber(data.watchers)}</span> watching
            </span>
          </div>
        </div>

        {}
        <div className="flex flex-col items-end gap-2 text-xs text-brand-muted shrink-0">
          {}
          <span className={`badge ${fromCache ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-accent/10 text-brand-accent'}`}>
            {fromCache ? 'âš¡ Cached' : 'âœ¦ Fresh analysis'}
          </span>

          {}
          <div className="flex flex-col items-end gap-1">
            <span className="badge bg-brand-border/50 text-brand-muted">
              {data.license}
            </span>
            <span className="flex items-center gap-1 text-brand-muted">
              <Clock size={11} />
              Analyzed {timeAgo(analyzedAt)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepoHeader;