const LoadingSpinner = () => {
  return (
    <div className="animate-fade-in">
      {}
      <div className="card mb-6 animate-pulse-slow">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-full bg-brand-border" />
          <div className="flex-1 space-y-2">
            <div className="h-6 w-64 rounded bg-brand-border" />
            <div className="h-4 w-96 rounded bg-brand-border" />
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card animate-pulse-slow space-y-2">
            <div className="h-3 w-16 rounded bg-brand-border" />
            <div className="h-8 w-24 rounded bg-brand-border" />
          </div>
        ))}
      </div>

      {}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="card animate-pulse-slow">
            <div className="h-4 w-32 rounded bg-brand-border mb-4" />
            <div className="h-56 rounded bg-brand-border" />
          </div>
        ))}
      </div>

      <div className="card animate-pulse-slow mb-6">
        <div className="h-4 w-40 rounded bg-brand-border mb-4" />
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="h-48 rounded bg-brand-border" />
          <div className="space-y-3">
            <div className="h-4 w-56 rounded bg-brand-border" />
            <div className="h-4 w-3/4 rounded bg-brand-border" />
            <div className="h-4 w-full rounded bg-brand-border" />
            <div className="h-4 w-5/6 rounded bg-brand-border" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;