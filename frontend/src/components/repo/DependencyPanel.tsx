import Card from '@/components/ui/Card';
import { Package } from 'lucide-react';

interface Props {
  dependencies: Record<string, string> | null;
  devDependencies: Record<string, string> | null;
}

interface DepListProps {
  title: string;
  deps: Record<string, string>;
  badgeColor: string;
}

const DepList = ({ title, deps, badgeColor }: DepListProps) => {
  const entries = Object.entries(deps);
  return (
    <div>
      <p className="text-xs font-semibold text-brand-muted uppercase tracking-wider mb-2">
        {title} ({entries.length})
      </p>
      <div className="flex flex-wrap gap-1.5">
        {entries.map(([name, version]) => (
          <a
            key={name}
            href={`https://npmjs.com/package/${name}`}
            target="_blank"
            rel="noopener noreferrer"
            title={version}
            className={`badge ${badgeColor} hover:opacity-80 transition-opacity cursor-pointer`}
          >
            {name}
          </a>
        ))}
      </div>
    </div>
  );
};

const DependencyPanel = ({ dependencies, devDependencies }: Props) => {
  const hasDeps    = dependencies && Object.keys(dependencies).length > 0;
  const hasDevDeps = devDependencies && Object.keys(devDependencies).length > 0;

  if (!hasDeps && !hasDevDeps) {
    return (
      <Card title="Dependencies" titleIcon={<Package size={14} className="text-brand-accent" />}>
        <p className="text-brand-muted text-sm">
          No package.json found â€” this may not be a Node.js project.
        </p>
      </Card>
    );
  }

  return (
    <Card title="Dependencies" titleIcon={<Package size={14} className="text-brand-accent" />}>
      <div className="space-y-4">
        {hasDeps && (
          <DepList
            title="Production"
            deps={dependencies!}
            badgeColor="bg-brand-accent/10 text-brand-accent"
          />
        )}
        {hasDevDeps && (
          <DepList
            title="Development"
            deps={devDependencies!}
            badgeColor="bg-brand-purple/10 text-brand-purple"
          />
        )}
      </div>
    </Card>
  );
};

export default DependencyPanel;