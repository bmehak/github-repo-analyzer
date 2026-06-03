const axios = require('axios');

const githubApi = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github.v3+json', 
      ...(process.env.GITHUB_TOKEN && {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    }),
  },
  timeout: 10000, 
});

const parseRepoUrl = (url) => {
  try {
    const cleanUrl = url.trim().replace(/\/$/, '');
    const urlObj = new URL(cleanUrl);

    if (urlObj.hostname !== 'github.com') {
      throw new Error('URL must be from github.com');
    }

    const parts = urlObj.pathname.split('/').filter(Boolean);

    if (parts.length < 2) {
      throw new Error('URL must point to a repository, e.g. github.com/owner/repo');
    }

    return {
      owner: parts[0],
      repoName: parts[1],
    };
  } catch (err) {

    throw new Error(`Invalid GitHub URL: ${err.message}`);
  }
};

const safeGet = async (url, params = {}) => {
  try {
    const response = await githubApi.get(url, { params });
    return response.data;
  } catch (error) {
    const status = error.response?.status;

    if (status === 404) {
      console.log(`Not found (404): ${url} â€” returning null`);
      return null;
    }
    if (status === 202) {
      console.log(`GitHub still computing stats (202): ${url} â€” returning null`);
      return null;
    }
    if (status === 403) {
      console.error('GitHub rate limit hit. Add a GITHUB_TOKEN to your .env');
      throw new Error('GitHub API rate limit exceeded. Please try again later.');
    }

    console.error(`GitHub API error for ${url}:`, error.message);
    return null;
  }
};

const fetchRepoData = async (repoUrl) => {
  const { owner, repoName } = parseRepoUrl(repoUrl);
  const baseEndpoint = `/repos/${owner}/${repoName}`;
  const [
    repoInfo,
    languages,
    contributors,
    commitActivity,
    packageJsonData,
  ] = await Promise.all([
    safeGet(baseEndpoint),
    safeGet(`${baseEndpoint}/languages`),
    safeGet(`${baseEndpoint}/contributors`, { per_page: 10 }), 
    safeGet(`${baseEndpoint}/stats/commit_activity`),
    safeGet(`${baseEndpoint}/contents/package.json`),
  ]);

  if (!repoInfo) {
    throw new Error(
      `Repository "${owner}/${repoName}" not found. Make sure it exists and is public.`
    );
  }
  const fileTreeData = await safeGet(
    `${baseEndpoint}/git/trees/${repoInfo.default_branch}`,
    { recursive: 0 } 
  );
  let dependencies = null;
  let devDependencies = null;

  if (packageJsonData && packageJsonData.content) {
    try {
      const decoded = Buffer.from(packageJsonData.content, 'base64').toString('utf-8');
      const parsed = JSON.parse(decoded);
      dependencies = parsed.dependencies || null;
      devDependencies = parsed.devDependencies || null;
    } catch (err) {
      console.log('Could not parse package.json:', err.message);
    }
  }

  const shapedContributors = (contributors || []).map((c) => ({
    login: c.login,
    avatarUrl: c.avatar_url,      
    profileUrl: c.html_url,
    contributions: c.contributions,
  }));

  const shapedFileTree = (fileTreeData?.tree || [])
    .filter((item) => !item.path.includes('/')) 
    .map((item) => ({
      path: item.path,
      type: item.type,  
      sha: item.sha,
    }))
    .sort((a, b) => {
      if (a.type === 'tree' && b.type === 'blob') return -1;
      if (a.type === 'blob' && b.type === 'tree') return 1;
      return a.path.localeCompare(b.path);
    });

    const shapedCommitActivity = Array.isArray(commitActivity)
      ? commitActivity.slice(-26).map((week) => ({
          week: week.week,
          total: week.total,
        }))
      : [];

  return {
    repoUrl,
    owner,
    repoName,
    stars: repoInfo.stargazers_count ?? 0,
    forks: repoInfo.forks_count ?? 0,
    openIssues: repoInfo.open_issues_count ?? 0,
    watchers: repoInfo.watchers_count ?? 0,
    description: repoInfo.description ?? '',
    primaryLanguage: repoInfo.language ?? 'Unknown',
    topics: repoInfo.topics ?? [],
    license: repoInfo.license?.name ?? 'No license',
    defaultBranch: repoInfo.default_branch ?? 'main',
    createdAt_github: repoInfo.created_at,
    pushedAt: repoInfo.pushed_at,
    languages: languages ?? {},
    contributors: shapedContributors,
    commitActivity: shapedCommitActivity,
    fileTree: shapedFileTree,
    dependencies,
    devDependencies,
  };
};

module.exports = { fetchRepoData, parseRepoUrl };