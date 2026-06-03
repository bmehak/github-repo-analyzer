import Card from '@/components/ui/Card';
import { Users } from 'lucide-react';
import { Contributor } from '@/types/repo';

interface Props { contributors: Contributor[] }

const ContributorList = ({ contributors }: Props) => {
  if (contributors.length === 0) {
    return (
      <Card title="Top Contributors" titleIcon={<Users size={14} className="text-brand-accent" />}>
        <p className="text-brand-muted text-sm">No contributor data available.</p>
      </Card>
    );
  }

  const maxContributions = contributors[0]?.contributions ?? 1;

  return (
    <Card title="Top Contributors" titleIcon={<Users size={14} className="text-brand-accent" />}>
      <div className="space-y-3">
        {contributors.map((contributor, index) => (
          <a
            key={contributor.login}
            href={contributor.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
          >
            {}
            <span className="text-xs text-brand-muted w-4 shrink-0">#{index + 1}</span>

            {}
            {}
            <img
              src={contributor.avatarUrl}
              alt={contributor.login}
              className="h-7 w-7 rounded-full border border-brand-border"
            />

            {}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-brand-text group-hover:text-brand-accent transition-colors truncate">
                  {contributor.login}
                </span>
                <span className="text-xs text-brand-muted shrink-0 ml-2">
                  {contributor.contributions.toLocaleString()}
                </span>
              </div>
              {}
              <div className="h-1 bg-brand-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-accent rounded-full transition-all duration-500"
                  style={{
                    width: `${(contributor.contributions / maxContributions) * 100}%`,
                  }}
                />
              </div>
            </div>
          </a>
        ))}
      </div>
    </Card>
  );
};

export default ContributorList;