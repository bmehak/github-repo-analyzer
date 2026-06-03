const RepoAnalysis = require('../models/RepoAnalysis');

const getCachedAnalysis = async (repoUrl) => {
  try {
    const cached = await RepoAnalysis.findOne({
      repoUrl: repoUrl.toLowerCase().trim(),
    });

    if (cached) {
      console.log(`Cache hit for: ${repoUrl}`);

      const ageMinutes = Math.round(
        (Date.now() - new Date(cached.analyzedAt).getTime()) / 1000 / 60
      );
      console.log(`Cache age: ${ageMinutes} minutes old`);
    }

    return cached;
  } catch (error) {
    console.error('Cache lookup error:', error.message);
    return null;
  }
};

const saveAnalysis = async (repoData, aiSummary) => {
  try {
    const documentData = {
      ...repoData,
      repoUrl: repoData.repoUrl.toLowerCase().trim(),
      aiSummary: aiSummary.fullSummary || '',
      aiSections: {
        whatItDoes: aiSummary.whatItDoes || '',
        techStack: aiSummary.techStack || '',
        whoUsesIt: aiSummary.whoUsesIt || '',
        thingsToLearn: aiSummary.thingsToLearn || '',
        beginnerTips: aiSummary.beginnerTips || '',
      },
      analyzedAt: new Date(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), 
    };

    const saved = await RepoAnalysis.findOneAndUpdate(
      { repoUrl: documentData.repoUrl }, 
      documentData,                       
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    );

    console.log(`Analysis saved to cache for: ${repoData.owner}/${repoData.repoName}`);
    return saved;

  } catch (error) {
    console.error('Cache save error:', error.message);
    return null;
  }
};

const getRecentAnalyses = async (limit = 10) => {
  try {
    return await RepoAnalysis.find(
      {}, 
      {
        repoUrl: 1,
        owner: 1,
        repoName: 1,
        stars: 1,
        forks: 1,
        primaryLanguage: 1,
        description: 1,
        analyzedAt: 1,
        topics: 1,
      }
    )
      .sort({ analyzedAt: -1 }) 
      .limit(limit);

  } catch (error) {
    console.error('Error fetching recent analyses:', error.message);
    return [];
  }
};

const deleteAnalysis = async (repoUrl) => {
  try {
    const result = await RepoAnalysis.deleteOne({
      repoUrl: repoUrl.toLowerCase().trim(),
    });
    return result.deletedCount > 0; 
  } catch (error) {
    console.error('Cache delete error:', error.message);
    return false;
  }
};

module.exports = {
  getCachedAnalysis,
  saveAnalysis,
  getRecentAnalyses,
  deleteAnalysis,
};