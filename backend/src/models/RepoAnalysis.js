const mongoose = require('mongoose');

const contributorSchema = new mongoose.Schema({
  login: String,
  avatarUrl: String,
  contributions: Number,
  profileUrl: String,
}, { _id: false }); 

const fileTreeSchema = new mongoose.Schema({
  path: String,
  type: { type: String, enum: ['blob', 'tree'] }, 
  sha: String,
}, { _id: false });

const repoAnalysisSchema = new mongoose.Schema({

  repoUrl: {
    type: String,
    required: true,    
    unique: true,     
    trim: true, 
  },
  owner: { type: String, required: true },
  repoName: { type: String, required: true },
  stars: { type: Number, default: 0 },
  forks: { type: Number, default: 0 },
  openIssues: { type: Number, default: 0 },
  watchers: { type: Number, default: 0 },
  description: { type: String, default: '' },
  primaryLanguage: { type: String, default: 'Unknown' },
  topics: [String],    
  license: { type: String, default: 'No license' },
  defaultBranch: { type: String, default: 'main' },
  createdAt_github: Date, 
  pushedAt: Date,         
  languages: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
  contributors: [contributorSchema],
  commitActivity: [{
    week: Number,
    total: Number,
    _id: false,
  }],

  fileTree: [fileTreeSchema],

  dependencies: {
    type: mongoose.Schema.Types.Mixed,
    default: null,
  },
  devDependencies: {
    type: mongoose.Schema.Types.Mixed,
    default: null,
  },

  aiSummary: {
    type: String,
    default: '',
  },

  aiSections: {
    whatItDoes: { type: String, default: '' },
    techStack: { type: String, default: '' },
    whoUsesIt: { type: String, default: '' },
    thingsToLearn: { type: String, default: '' },
    beginnerTips: { type: String, default: '' },
  },

  analyzedAt: {
    type: Date,
    default: Date.now,  
  },

  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 24 * 60 * 60 * 1000), 
  },
});

module.exports = mongoose.model('RepoAnalysis', repoAnalysisSchema);