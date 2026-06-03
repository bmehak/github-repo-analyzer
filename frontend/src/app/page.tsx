'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GitBranch, Search, Zap, Database, Brain } from 'lucide-react';
import { analyzeRepo } from '@/lib/api';

export default function HomePage() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setError('');
    setLoading(true);

    try {
      const result = await analyzeRepo(url.trim());
      sessionStorage.setItem('repoAnalysis', JSON.stringify(result));
      router.push('/repo');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: Search,   label: 'Repo Stats',        desc: 'Stars, forks, issues, contributors' },
    { icon: Brain,    label: 'Local Insights',     desc: 'Metadata-driven beginner insights' },
    { icon: Zap,      label: 'Language Charts',    desc: 'Visual language breakdown' },
    { icon: Database, label: 'Smart Caching',      desc: 'Results cached for 24 hours' },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] animate-fade-in">
      <div className="text-center mb-10">
        <div className="flex justify-center mb-4">
          <div className="p-3 rounded-2xl bg-brand-accent/10 border border-brand-accent/20">
            <GitBranch size={36} className="text-brand-accent" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-brand-text mb-3">
          GitHub Repo Analyzer
        </h1>
        <p className="text-brand-muted text-lg max-w-md">
          Paste any public GitHub repository URL and get local insights in seconds.
        </p>
      </div>

      <form onSubmit={handleAnalyze} className="w-full max-w-2xl space-y-3">
        <div className="relative">
          <GitBranch
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none"
          />
          <input
            type="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError('');
            }}
            placeholder="https://github.com/facebook/react"
            disabled={loading}
            className="w-full pl-9 pr-4 py-3 bg-brand-surface border border-brand-border rounded-lg text-brand-text placeholder:text-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent/50 focus:border-brand-accent transition-all disabled:opacity-50"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="w-full px-6 py-3 bg-brand-accent text-white font-medium rounded-lg hover:bg-brand-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Search size={16} />
              Analyze repository
            </>
          )}
        </button>

        {error && (
          <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
            <span>!</span> {error}
          </p>
        )}

        {loading && (
          <p className="mt-2 text-sm text-brand-muted text-center">
            Fetching repository data and building local insights...
          </p>
        )}
      </form>

      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        <span className="text-xs text-brand-muted">Try:</span>
        {[
          'https://github.com/expressjs/express',
          'https://github.com/vercel/next.js',
          'https://github.com/axios/axios',
        ].map((exampleUrl) => (
          <button
            key={exampleUrl}
            type="button"
            onClick={() => setUrl(exampleUrl)}
            className="text-xs text-brand-accent hover:underline"
          >
            {exampleUrl.replace('https://github.com/', '')}
          </button>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl">
        {features.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="card text-center hover:border-brand-accent/30 transition-colors">
            <Icon size={20} className="text-brand-accent mx-auto mb-2" />
            <p className="text-sm font-medium text-brand-text">{label}</p>
            <p className="text-xs text-brand-muted mt-0.5">{desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}