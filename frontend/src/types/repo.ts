export interface Contributor {
  login: string;
  avatarUrl: string;
  profileUrl: string;
  contributions: number;
}

export interface CommitWeek {
  week: number;   
  total: number;  
}

export interface FileTreeItem {
  path: string;
  type: 'blob' | 'tree';  
  sha: string;
}

export interface AISections {
  whatItDoes: string;
  techStack: string;
  whoUsesIt: string;
  thingsToLearn: string;
  beginnerTips: string;
}

export interface RepoAnalysis {

  repoUrl: string;
  owner: string;
  repoName: string;

  stars: number;
  forks: number;
  openIssues: number;
  watchers: number;
  description: string;
  primaryLanguage: string;
  topics: string[];
  license: string;
  defaultBranch: string;
  createdAt_github: string;  
  pushedAt: string;

  languages: Record<string, number>;   
  contributors: Contributor[];
  commitActivity: CommitWeek[];
  fileTree: FileTreeItem[];
  dependencies: Record<string, string> | null;
  devDependencies: Record<string, string> | null;

  aiSummary: string;
  aiSections: AISections;
}

export interface RepoSummary {
  repoUrl: string;
  owner: string;
  repoName: string;
  stars: number;
  forks: number;
  primaryLanguage: string;
  description: string;
  topics: string[];
  analyzedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  fromCache?: boolean;
  analyzedAt?: string;
  elapsedSeconds?: number;
  count?: number;
  data: T;
  error?: string;
}