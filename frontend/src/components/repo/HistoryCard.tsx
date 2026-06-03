import { Star, GitFork, Clock, Code2, ArrowRight, Loader2 } from 'lucide-react';
import { RepoSummary } from '@/types/repo';
import { formatNumber } from '@/components/ui/StatBadge';

interface Props {
  repo: RepoSummary;
  onSelect: (repoUrl: string) => void;  
  isLoading: boolean;                    
}

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript:  'bg-yellow-400',
  TypeScript:  'bg-blue-400',
  Python:      'bg-green-400',
  Go:          'bg-cyan-400',
  Rust:        'bg-orange-400',
  Java:        'bg-red-400',
  'C++':       'bg-pink-400',
  C:           'bg-purple-400',
  Ruby:        'bg-red-500',
  PHP:         'bg-indigo-400',
  Swift:       'bg-orange-300',
  Kotlin:      'bg-violet-400',
};

const timeAgo = (isoString: string): string => {
  const diff = Date.now() - new Date(isoString).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1)  return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24)   return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

const HistoryCard = ({ repo, onSelect, isLoading }: Props) => {
  const langColor = LANGUAGE_COLORS[repo.primaryLanguage] ?? 'bg-brand-muted';

  return (
    <button
      onClick={() => onSelect(repo.repoUrl)}
      disabled={isLoading}
      className="w-full text-left card hover:border-brand-accent/40 hover:bg-brand-surface/80 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed group"
    >
      <div className="flex items-start justify-between gap-3">

        {}
        <div className="flex-1 min-w-0">

          {}
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-brand-text group-hover:text-brand-accent transition-colors truncate">
              <span className="text-brand-muted">{repo.owner}/</span>
              {repo.repoName}
            </h3>
          </div>

          {}
          {repo.description && (
            <p className="text-sm text-brand-muted mt-1 line-clamp-2 leading-relaxed">
              {repo.description}
            </p>
          )}

          {}
          {repo.topics?.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {repo.topics.slice(0, 4).map((topic) => (
                <span
                  key={topic}
                  className="badge bg-brand-accent/10 text-brand-accent text-xs"
                >
                  {topic}
                </span>
              ))}
              {repo.topics.length > 4 && (
                <span className="text-xs text-brand-muted self-center">
                  +{repo.topics.length - 4}
                </span>
              )}
            </div>
          )}

          {}
          <div className="flex items-center gap-4 mt-3 text-xs text-brand-muted">
            {}
            {repo.primaryLanguage && (
              <span className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${langColor}`} />
                <Code2 size={11} />
                {repo.primaryLanguage}
              </span>
            )}

            {}
            <span className="flex items-center gap-1">
              <Star size={11} className="text-yellow-400" />
              {formatNumber(repo.stars)}
            </span>

            {}
            <span className="flex items-center gap-1">
              <GitFork size={11} className="text-brand-accent" />
              {formatNumber(repo.forks)}
            </span>

            {}
            <span className="flex items-center gap-1 ml-auto">
              <Clock size={11} />
              {timeAgo(repo.analyzedAt)}
            </span>
          </div>
        </div>

        {}
        <div className="shrink-0 mt-1">
          {isLoading ? (
            <Loader2 size={16} className="text-brand-accent animate-spin" />
          ) : (
            <ArrowRight
              size={16}
              className="text-brand-border group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all"
            />
          )}
        </div>

      </div>
    </button>
  );
};

export default HistoryCard;