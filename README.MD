# GitHub Repo Analyzer

A full-stack web application that analyzes public GitHub repositories and generates actionable insights from repository metadata. The platform provides repository statistics, language analysis, contributor analytics, dependency detection, repository health scoring, file structure visualization, and beginner-friendly project insights.

Built with **Next.js**, **TypeScript**, **Node.js**, **Express**, **MongoDB**, and the **GitHub REST API**.

---

## Overview

GitHub Repo Analyzer helps developers quickly understand any public GitHub repository without manually browsing through source code, commits, contributors, and project structure.

Simply paste a GitHub repository URL, and the application generates:

- Repository statistics
- Language distribution charts
- Repository health score
- Contributor analytics
- Dependency analysis
- File structure visualization
- Repository timeline
- Beginner-friendly project insights
- Analysis history with caching

The goal is to make repository exploration easier for students, developers, recruiters, and open-source contributors.

---

## Features

### Repository Analysis

Analyze any public GitHub repository and retrieve:

- Repository name and description
- Stars
- Forks
- Open issues
- Watchers
- License information
- Topics/tags
- Default branch
- Creation date
- Last push date

---

### Language Distribution

Visualize language usage across the repository.

Features:

- Interactive doughnut chart
- Percentage breakdown
- Language concentration analysis
- Language balance scoring

Example:

- Python — 99.9%
- HTML — 0.1%
- Shell — 0.0%
- CSS — 0.0%

---

### Repository Health Score

Automatically calculates a repository health score based on:

#### Freshness

- Time since last commit
- Recent activity

#### Community

- Number of contributors
- Contribution distribution

#### Activity

- Repository engagement
- Repository updates

#### Balance

- Language diversity
- Contribution spread

The score provides a quick indication of repository quality and maintenance status.

---

### Contributor Analytics

Displays:

- Top contributors
- Commit counts
- Contributor ranking
- Contribution distribution

Useful for understanding project ownership and community involvement.

---

### Repository Timeline

Shows:

- Repository creation date
- Last push date
- Analysis date

Provides a quick lifecycle overview.

---

### Dependency Analysis

Automatically detects project dependencies.

Current support:

- Node.js projects (`package.json`)

Displays:

- Production dependencies
- Development dependencies
- Dependency count

Gracefully handles repositories without package metadata.

---

### File Structure Explorer

Displays repository structure including:

- Folders
- Source files
- Configuration files

Useful for quickly understanding project organization.

---

### Local Insights Engine

Generates educational repository insights directly from metadata.

Includes:

#### What This Project Does

Beginner-friendly explanation of repository purpose.

#### Tech Stack Breakdown

Explains:

- Primary language
- Supporting languages
- Technology indicators

#### Who Uses This

Suggests likely target users and audiences.

#### Things to Learn

Highlights concepts a student can learn from the project.

#### Beginner Tips

Provides a roadmap for exploring the codebase.

---

### Analysis History

Stores repository analyses in MongoDB.

Features:

- History page
- Recently analyzed repositories
- Quick access to previous analyses
- Cached results

---

### Smart Caching

To reduce GitHub API usage:

- Results are cached in MongoDB
- Cache validity: 24 hours
- Re-analysis option available

Benefits:

- Faster responses
- Lower API consumption
- Reduced latency

---

## Tech Stack

### Frontend

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Lucide React
- Recharts

### Backend

- Node.js
- Express.js
- Axios
- Mongoose

### Database

- MongoDB Atlas

### External APIs

- GitHub REST API

---

## Architecture

```text
github-repo-analyzer
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   └── app.js
│   │
│   ├── package.json
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── app
│   │   ├── components
│   │   ├── lib
│   │   └── types
│   │
│   ├── public
│   ├── package.json
│   └── next.config.ts
│
└── README.md
```

---

## Backend Structure

### Config

Contains database configuration.

```text
config/
└── db.js
```

---

### Controllers

Handles request processing.

```text
controllers/
└── repoController.js
```

---

### Models

MongoDB schemas.

```text
models/
└── RepoAnalysis.js
```

---

### Routes

API endpoint definitions.

```text
routes/
└── repoRoutes.js
```

---

### Services

Business logic layer.

```text
services/
├── cacheService.js
├── githubService.js
└── localInsightsService.js
```

---

## Frontend Structure

### Pages

```text
app/
├── page.tsx
├── repo/page.tsx
└── history/page.tsx
```

---

### Components

```text
components/
├── layout/
├── repo/
├── theme/
└── ui/
```

Key components:

- RepoHeader
- StatsGrid
- LanguageChart
- DependencyPanel
- ContributorList
- FileTree
- RepositoryOverview
- RepoTimeline
- HistoryCard
- LocalInsights

---

## API Endpoints

### Analyze Repository

```http
POST /api/repositories/analyze
```

Request:

```json
{
  "url": "https://github.com/facebook/react"
}
```

Response:

```json
{
  "name": "react",
  "owner": "facebook",
  "stars": 240000,
  "forks": 50000,
  "languages": {},
  "contributors": []
}
```

---

### Get Analysis History

```http
GET /api/repositories/history
```

Returns cached repository analyses.

---

### Re-analyze Repository

```http
POST /api/repositories/reanalyze
```

Forces a fresh analysis.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/bmehak/github-repo-analyzer.git

cd github-repo-analyzer
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

GITHUB_TOKEN=your_github_personal_access_token
```

Run backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

---

## Usage

### Analyze a Repository

Paste:

```text
https://github.com/facebook/react
```

Click Analyze.

The application automatically:

1. Fetches GitHub metadata
2. Retrieves contributors
3. Fetches languages
4. Builds file tree
5. Detects dependencies
6. Calculates health score
7. Generates insights
8. Stores analysis in cache

---

## Example Repositories

Try:

```text
https://github.com/facebook/react
```

```text
https://github.com/vercel/next.js
```

```text
https://github.com/expressjs/express
```

```text
https://github.com/pallets/flask
```

---

## Future Improvements

### AI-Powered Repository Insights

- GPT-generated summaries
- Codebase walkthroughs
- Learning recommendations

### Advanced Analytics

- Commit heatmaps
- Contributor trends
- Release analysis

### Repository Comparison

Compare two repositories side-by-side.

### Export Features

- PDF reports
- CSV export
- Shareable links

### Authentication

- GitHub OAuth
- Saved favorites
- Personalized dashboard

---

## Screenshots

### Home Page

- Repository URL input
- Feature overview
- Quick repository suggestions

### Repository Analysis

- Repository statistics
- Health score
- Language distribution
- Timeline
- Contributors
- Dependencies
- Local insights

### History Page

- Recently analyzed repositories
- Cached analysis retrieval

---

## Challenges Solved

- GitHub API rate limits
- Repository caching
- Dynamic file-tree generation
- Repository health scoring
- Contributor aggregation
- Metadata-driven insight generation

---

## Learning Outcomes

This project demonstrates:

- Full-stack application development
- REST API integration
- MongoDB data modeling
- Next.js App Router
- TypeScript development
- Data visualization
- Caching strategies
- Software architecture principles

---

## Author

**Bhoomika Chourasiya**

B.Tech Computer Science & Engineering  
Indian Institute of Technology Roorkee

GitHub: https://github.com/bmehak

---

## License

This project is intended for educational and portfolio purposes.