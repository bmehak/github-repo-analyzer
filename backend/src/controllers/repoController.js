const { fetchRepoData } = require('../services/githubService');
const { generateLocalInsights } = require('../services/localInsightsService');
const {
  getCachedAnalysis,
  saveAnalysis,
  getRecentAnalyses,
  deleteAnalysis,
} = require('../services/cacheService');

const analyzeRepo = async (req, res, next) => {
  try {
    const { repoUrl } = req.body;

    if (!repoUrl) {
      return res.status(400).json({
        success: false,
        error: 'repoUrl is required in the request body',
      });
    }

    if (typeof repoUrl !== 'string' || repoUrl.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'repoUrl must be a non-empty string',
      });
    }

    if (!repoUrl.includes('github.com')) {
      return res.status(400).json({
        success: false,
        error: 'Only GitHub repository URLs are supported',
      });
    }

    const normalizedUrl = repoUrl.trim().toLowerCase();

    const cached = await getCachedAnalysis(normalizedUrl);

    if (cached) {
      return res.status(200).json({
        success: true,
        fromCache: true,         
        analyzedAt: cached.analyzedAt,
        data: formatResponse(cached),
      });
    }

    const startTime = Date.now();
    console.log(`Starting fresh analysis for: ${normalizedUrl}`);

    const repoData = await fetchRepoData(normalizedUrl);

    const aiSummary = await generateLocalInsights(repoData);

    const savedAnalysis = await saveAnalysis(repoData, aiSummary);

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log(`Analysis complete in ${elapsed}s for: ${repoData.owner}/${repoData.repoName}`);

    const responseData = savedAnalysis
      ? formatResponse(savedAnalysis)
      : formatManualResponse(repoData, aiSummary);

    return res.status(200).json({
      success: true,
      fromCache: false,
      analyzedAt: new Date(),
      elapsedSeconds: parseFloat(elapsed),
      data: responseData,
    });

  } catch (error) {
    next(error);
  }
};

const getHistory = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const safeLimit = Math.min(limit, 50);

    const analyses = await getRecentAnalyses(safeLimit);

    return res.status(200).json({
      success: true,
      count: analyses.length,
      data: analyses.map((a) => ({
        repoUrl: a.repoUrl,
        owner: a.owner,
        repoName: a.repoName,
        stars: a.stars,
        forks: a.forks,
        primaryLanguage: a.primaryLanguage,
        description: a.description,
        topics: a.topics,
        analyzedAt: a.analyzedAt,
      })),
    });

  } catch (error) {
    next(error);
  }
};

const clearCache = async (req, res, next) => {
  try {
    const { repoUrl } = req.body;

    if (!repoUrl) {
      return res.status(400).json({
        success: false,
        error: 'repoUrl is required',
      });
    }

    const deleted = await deleteAnalysis(repoUrl.trim().toLowerCase());

    return res.status(200).json({
      success: true,
      deleted,
      message: deleted
        ? 'Cache cleared. Next analysis will fetch fresh data.'
        : 'No cached analysis found for this URL.',
    });

  } catch (error) {
    next(error);
  }
};

const healthCheck = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Repo analysis API is healthy',
    timestamp: new Date().toISOString(),
  });
};

const formatResponse = (doc) => ({
  repoUrl: doc.repoUrl,
  owner: doc.owner,
  repoName: doc.repoName,
  stars: doc.stars,
  forks: doc.forks,
  openIssues: doc.openIssues,
  watchers: doc.watchers,
  description: doc.description,
  primaryLanguage: doc.primaryLanguage,
  topics: doc.topics,
  license: doc.license,
  defaultBranch: doc.defaultBranch,
  createdAt_github: doc.createdAt_github,
  pushedAt: doc.pushedAt,
  languages: doc.languages,
  contributors: doc.contributors,
  commitActivity: doc.commitActivity,
  fileTree: doc.fileTree,
  dependencies: doc.dependencies,
  devDependencies: doc.devDependencies,
  aiSummary: doc.aiSummary,
  aiSections: doc.aiSections,
});






const formatManualResponse = (repoData, aiSummary) => ({
  ...repoData,
  aiSummary: aiSummary.fullSummary || '',
  aiSections: {
    whatItDoes: aiSummary.whatItDoes || '',
    techStack: aiSummary.techStack || '',
    whoUsesIt: aiSummary.whoUsesIt || '',
    thingsToLearn: aiSummary.thingsToLearn || '',
    beginnerTips: aiSummary.beginnerTips || '',
  },
});

module.exports = {
  analyzeRepo,
  getHistory,
  clearCache,
  healthCheck,
};