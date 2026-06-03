const getSortedEntries = (map = {}) =>
  Object.entries(map).sort((a, b) => b[1] - a[1]);

const getDependencyNames = (repoData) => {
  const dependencies = Object.keys(repoData.dependencies || {});
  const devDependencies = Object.keys(repoData.devDependencies || {});
  return [...new Set([...dependencies, ...devDependencies])];
};

const detectProjectType = (repoData, dependencyNames) => {
  const dependencySet = new Set(dependencyNames.map((name) => name.toLowerCase()));
  const fileNames = (repoData.fileTree || []).map((file) => file.path.toLowerCase());

  if (dependencySet.has('next') || dependencySet.has('next-auth') || fileNames.includes('next.config.ts')) {
    return 'Next.js app';
  }

  if (dependencySet.has('react') && dependencySet.has('vite')) {
    return 'React app';
  }

  if (dependencySet.has('express')) {
    return 'Node.js API';
  }

  if (dependencySet.has('mongoose')) {
    return 'MongoDB-backed service';
  }

  return 'software project';
};

const buildPrimarySummary = (repoData, topLanguages, dependencyNames, projectType) => {
  const secondaryLanguages = topLanguages.slice(1, 3).map(([name]) => name);
  const languagePart = topLanguages.length > 0
    ? secondaryLanguages.length > 0
      ? `It is led by ${topLanguages[0][0]} and also uses ${secondaryLanguages.join(', ')}.`
      : `It is primarily written in ${topLanguages[0][0]}.`
    : `It is centered on ${repoData.primaryLanguage}.`;

  const dependencyPart = dependencyNames.length > 0
    ? `The repo declares ${dependencyNames.length} package dependencies, which gives a strong signal about its runtime stack.`
    : 'The repository does not expose package metadata, so the stack is inferred mainly from file structure and GitHub metadata.';

  return `${repoData.repoName} is a ${projectType} built around ${repoData.primaryLanguage}. ${languagePart} ${dependencyPart} It has ${repoData.stars} stars, ${repoData.forks} forks, and ${repoData.contributors.length} contributors, which suggests an active codebase with visible collaboration.`;
};

const generateLocalInsights = async (repoData) => {
  const topLanguages = getSortedEntries(repoData.languages || {}).slice(0, 3);
  const dependencyNames = getDependencyNames(repoData);
  const projectType = detectProjectType(repoData, dependencyNames);
  const primaryDependencies = dependencyNames.slice(0, 5);

  const summary = buildPrimarySummary(repoData, topLanguages, dependencyNames, projectType);

  return {
    fullSummary: summary,
    whatItDoes:
      repoData.description ||
      `Repository metadata indicates this is a ${projectType.toLowerCase()}, but no description was provided.`,
    techStack: [
      `Primary language: ${repoData.primaryLanguage}`,
      topLanguages.length > 0
        ? `Top languages: ${topLanguages.map(([name]) => name).join(', ')}`
        : 'Top languages: not enough data yet',
      primaryDependencies.length > 0
        ? `Detected dependencies: ${primaryDependencies.join(', ')}`
        : 'Detected dependencies: none exposed in package metadata',
    ].join('\n'),
    whoUsesIt: [
      `Best suited for developers working on ${repoData.primaryLanguage} projects.`,
      repoData.topics?.length > 0
        ? `Relevant topics: ${repoData.topics.join(', ')}`
        : 'Relevant topics were not published on GitHub.',
    ].join('\n'),
    thingsToLearn: [
      `1. Repository structure in a ${projectType.toLowerCase()}`,
      '2. Dependency and configuration layout',
      '3. Commit activity and collaboration patterns',
      '4. Language mix and code organization',
      '5. Entry points and runtime flow',
    ].join('\n'),
    beginnerTips: [
      '1. Start with the README and root config files',
      '2. Open the highest-signal folders first',
      '3. Inspect package and build configuration',
      '4. Trace the main entry point before diving into features',
      '5. Compare recent commits to understand active work',
    ].join('\n'),
  };
};

module.exports = { generateLocalInsights };