'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { RepoAnalysis } from '@/types/repo';
import { analyzeRepo, clearCache } from '@/lib/api';

import LoadingSpinner  from '@/components/ui/LoadingSpinner';
import RepoHeader      from '@/components/repo/RepoHeader';
import StatsGrid       from '@/components/repo/StatsGrid';
import LanguageChart   from '@/components/repo/LanguageChart';
import CommitChart     from '@/components/repo/CommitChart';
import ContributorList from '@/components/repo/ContributorList';
import FileTree        from '@/components/repo/FileTree';
import DependencyPanel from '@/components/repo/DependencyPanel';
import LocalInsights   from '@/components/repo/LocalInsights';
import RepositoryOverview from '@/components/repo/RepositoryOverview';
import RepoTimeline    from '@/components/repo/RepoTimeline';

interface StoredResult {
  data: RepoAnalysis;
  fromCache: boolean;
  analyzedAt: string;
  elapsedSeconds?: number;
}

export default function RepoPage() {
  const router = useRouter();

  const [result, setResult]       = useState<StoredResult | null>(null);
  const [loading, setLoading]     = useState(true);
  const [reanalyzing, setReanalyzing] = useState(false);
  const [error, setError]         = useState('');


  useEffect(() => {
    const stored = sessionStorage.getItem('repoAnalysis');

    if (!stored) {

      router.replace('/');
      return;
    }

    try {
      setResult(JSON.parse(stored));
    } catch {
      router.replace('/');
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleReanalyze = async () => {
    if (!result) return;
    setReanalyzing(true);
    setError('');

    try {

      await clearCache(result.data.repoUrl);
      const fresh = await analyzeRepo(result.data.repoUrl);
      sessionStorage.setItem('repoAnalysis', JSON.stringify(fresh));
      setResult(fresh);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Re-analysis failed');
    } finally {
      setReanalyzing(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (!result) return null; // Router is redirecting â€” render nothing

  const { data, fromCache, analyzedAt, elapsedSeconds } = result;

  return (
    <div className="animate-fade-in">

      {}
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-text transition-colors"
        >
          <ArrowLeft size={15} />
          Analyze another repo
        </Link>

        <div className="flex items-center gap-3">
          {}
          {!fromCache && elapsedSeconds && (
            <span className="text-xs text-brand-muted hidden sm:block">
              Analyzed in {elapsedSeconds}s
            </span>
          )}

          {}
          <button
            onClick={handleReanalyze}
            disabled={reanalyzing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border border-brand-border text-brand-muted hover:text-brand-text hover:border-brand-accent/50 transition-all disabled:opacity-50"
          >
            <RefreshCw size={13} className={reanalyzing ? 'animate-spin' : ''} />
            {reanalyzing ? 'Re-analyzing...' : 'Re-analyze'}
          </button>
        </div>
      </div>

      {}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400 text-sm">
          âš  {error}
        </div>
      )}

      {}
      <RepoHeader data={data} fromCache={fromCache} analyzedAt={analyzedAt} />

      {}
      <StatsGrid data={data} />

      {}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <LanguageChart languages={data.languages} />
        <RepositoryOverview data={data} />
      </div>

      {}
      <div className="mb-6">
        <RepoTimeline data={data} analyzedAt={analyzedAt} />
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <CommitChart   commitActivity={data.commitActivity} />
        <ContributorList contributors={data.contributors} />
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <FileTree        fileTree={data.fileTree} />
        <DependencyPanel
          dependencies={data.dependencies}
          devDependencies={data.devDependencies}
        />
      </div>

      {}
      <LocalInsights
        aiSections={data.aiSections}
        aiSummary={data.aiSummary}
      />

    </div>
  );
}