import Card from '@/components/ui/Card';
import { Brain, Lightbulb, Code2, Users, BookOpen, Rocket } from 'lucide-react';
import { AISections } from '@/types/repo';

interface Props {
  aiSections: AISections;
  aiSummary: string;
}

interface SectionProps {
  icon: React.ReactNode;
  title: string;
  content: string;
  accent: string;
}

const InsightSectionBlock = ({ icon, title, content, accent }: SectionProps) => {
  if (!content) return null;

  return (
    <div className={`rounded-lg border p-4 ${accent}`}>
      <h3 className="flex items-center gap-2 text-sm font-semibold text-brand-text mb-2">
        {icon}
        {title}
      </h3>
      <div className="space-y-1">
        {content.split('\n').filter(Boolean).map((line, i) => (
          <p key={i} className="text-sm text-brand-muted leading-relaxed">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
};

const LocalInsights = ({ aiSections, aiSummary }: Props) => {
  const hasStructuredSections = Object.values(aiSections).some((v) => v.length > 0);

  return (
    <Card
      title="Local Insights"
      titleIcon={<Brain size={14} className="text-brand-purple" />}
      badge={
        <span className="badge bg-brand-purple/10 text-brand-purple text-xs">
          Built from repository metadata
        </span>
      }
    >
      {hasStructuredSections ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InsightSectionBlock
            icon={<Lightbulb size={14} className="text-yellow-400" />}
            title="What This Project Does"
            content={aiSections.whatItDoes}
            accent="border-yellow-400/20 bg-yellow-400/5"
          />
          <InsightSectionBlock
            icon={<Code2 size={14} className="text-brand-accent" />}
            title="Tech Stack Breakdown"
            content={aiSections.techStack}
            accent="border-brand-accent/20 bg-brand-accent/5"
          />
          <InsightSectionBlock
            icon={<Users size={14} className="text-brand-green" />}
            title="Who Uses This"
            content={aiSections.whoUsesIt}
            accent="border-brand-green/20 bg-brand-green/5"
          />
          <InsightSectionBlock
            icon={<BookOpen size={14} className="text-brand-purple" />}
            title="Things to Learn"
            content={aiSections.thingsToLearn}
            accent="border-brand-purple/20 bg-brand-purple/5"
          />
          <InsightSectionBlock
            icon={<Rocket size={14} className="text-brand-orange" />}
            title="Beginner Tips"
            content={aiSections.beginnerTips}
            accent="border-brand-orange/20 bg-brand-orange/5"
          />
        </div>
      ) : (
        <div className="rounded-lg border p-4 border-brand-border bg-brand-bg">
          <p className="text-sm text-brand-muted leading-relaxed">{aiSummary}</p>
        </div>
      )}
    </Card>
  );
};

export default LocalInsights;