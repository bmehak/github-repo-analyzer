'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { History, RefreshCw, GitBranch, SearchX } from 'lucide-react';
import Link from 'next/link';

import { RepoSummary } from '@/types/repo';
import { getHistory, analyzeRepo } from '@/lib/api';
import HistoryCard from '@/components/repo/HistoryCard';

export default function HistoryPage() {
  const router = useRouter();

  const [repos, setRepos]           = useState<RepoSummary[]>([]);
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]           = useState('');


  const [loadingUrl, setLoadingUrl] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setError('');
    try {
      const data = await getHistory(20); // show up to 20 recent analyses
      setRepos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load history');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchHistory();
  };



  const handleSelectRepo = async (repoUrl: string) => {
    setLoadingUrl(repoUrl);
    setError('');

    try {
      const result = await analyzeRepo(repoUrl);

      sessionStorage.setItem('repoAnalysis', JSON.stringify(result));
      router.push('/repo');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load repository');
      setLoadingUrl('');
    }
  };

  if (loading) {
    return (
      <div>
        <HistoryPageHeader onRefresh={handleRefresh} refreshing={false} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card animate-pulse-slow space-y-3">
              <div className="h-4 w-48 rounded bg-brand-border" />
              <div className="h-3 w-full rounded bg-brand-border" />
              <div className="h-3 w-3/4 rounded bg-brand-border" />
              <div className="flex gap-3 mt-2">
                <div className="h-3 w-16 rounded bg-brand-border" />
                <div className="h-3 w-12 rounded bg-brand-border" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!loading && repos.length === 0 && !error) {
    return (
      <div>
        <HistoryPageHeader onRefresh={handleRefresh} refreshing={refreshing} />
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border mb-4">
            <SearchX size={32} className="text-brand-muted" />
          </div>
          <h2 className="text-lg font-semibold text-brand-text mb-2">No analyses yet</h2>
          <p className="text-brand-muted text-sm mb-6 max-w-xs">
            Analyze a GitHub repository and it will appear here for quick access.
          </p>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2 bg-brand-accent text-white rounded-lg text-sm hover:bg-brand-accent/90 transition-colors"
          >
            <GitBranch size={15} />
            Analyze your first repo
          </Link>
        </div>
      </div>
    );
  }

  if (error && repos.length === 0) {
    return (
      <div>
        <HistoryPageHeader onRefresh={handleRefresh} refreshing={refreshing} />
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-red-400 text-sm mb-4">âš  {error}</p>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-brand-surface border border-brand-border rounded-lg text-sm text-brand-text hover:border-brand-accent/50 transition-colors"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <HistoryPageHeader onRefresh={handleRefresh} refreshing={refreshing} />

      {}
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-400/10 border border-red-400/20 text-red-400 text-sm">
          âš  {error}
        </div>
      )}

      {}
      <p className="text-sm text-brand-muted mb-4">
        {repos.length} {repos.length === 1 ? 'repository' : 'repositories'} analyzed
      </p>

      {}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo) => (
          <HistoryCard
            key={repo.repoUrl}
            repo={repo}
            onSelect={handleSelectRepo}
            isLoading={loadingUrl === repo.repoUrl}
          />
        ))}
      </div>

      {}
      <p className="text-xs text-brand-muted text-center mt-8">
        Analyses are cached for 24 hours Â· Click any repo to reload its dashboard
      </p>
    </div>
  );
}

interface HeaderProps {
  onRefresh: () => void;
  refreshing: boolean;
}

const HistoryPageHeader = ({ onRefresh, refreshing }: HeaderProps) => (
  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="flex items-center gap-2 text-2xl font-bold text-brand-text">
        <History size={22} className="text-brand-accent" />
        Analysis History
      </h1>
      <p className="text-sm text-brand-muted mt-1">
        Recently analyzed repositories â€” cached for 24 hours
      </p>
    </div>
    <button
      onClick={onRefresh}
      disabled={refreshing}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border border-brand-border text-brand-muted hover:text-brand-text hover:border-brand-accent/50 transition-all disabled:opacity-50"
    >
      <RefreshCw size={13} className={refreshing ? 'animate-spin' : ''} />
      {refreshing ? 'Refreshing...' : 'Refresh'}
    </button>
  </div>
);