import Card from '@/components/ui/Card';
import { FolderOpen, FileCode, FolderTree } from 'lucide-react';
import { FileTreeItem } from '@/types/repo';

interface Props { fileTree: FileTreeItem[] }

const getFileColor = (filename: string): string => {
  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  const colorMap: Record<string, string> = {
    ts: 'text-blue-400', tsx: 'text-blue-400',
    js: 'text-yellow-400', jsx: 'text-yellow-400',
    json: 'text-brand-orange', md: 'text-brand-muted',
    css: 'text-pink-400', scss: 'text-pink-400',
    py: 'text-green-400', go: 'text-cyan-400',
    rs: 'text-orange-400', java: 'text-red-400',
    html: 'text-brand-orange', yml: 'text-brand-purple',
    yaml: 'text-brand-purple', env: 'text-brand-green',
  };
  return colorMap[ext] ?? 'text-brand-muted';
};

const FileTree = ({ fileTree }: Props) => {
  if (fileTree.length === 0) {
    return (
      <Card title="File Structure" titleIcon={<FolderTree size={14} className="text-brand-accent" />}>
        <p className="text-brand-muted text-sm">No file tree data available.</p>
      </Card>
    );
  }

  const folders = fileTree.filter((f) => f.type === 'tree');
  const files   = fileTree.filter((f) => f.type === 'blob');

  return (
    <Card
      title="File Structure"
      titleIcon={<FolderTree size={14} className="text-brand-accent" />}
      badge={<span className="text-xs text-brand-muted">{fileTree.length} items</span>}
    >
      <div className="font-mono text-xs space-y-0.5 max-h-72 overflow-y-auto pr-1">
        {[...folders, ...files].map((item, index) => {
          const isLast = index === fileTree.length - 1;
          const isFolder = item.type === 'tree';

          return (
            <div
              key={item.sha}
              className="flex items-center gap-2 py-0.5 px-2 rounded hover:bg-brand-border/30 transition-colors"
            >
              <span className="text-brand-border select-none">
                {isLast ? '`--' : '|--'}
              </span>

              {isFolder ? (
                <FolderOpen size={13} className="text-brand-accent shrink-0" />
              ) : (
                <FileCode size={13} className={`${getFileColor(item.path)} shrink-0`} />
              )}

              <span className={isFolder ? 'text-brand-accent font-medium' : getFileColor(item.path)}>
                {item.path}
                {isFolder && '/'}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default FileTree;