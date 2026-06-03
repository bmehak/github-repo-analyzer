# GitHub Repo Analyzer

Analyze public GitHub repositories with language insights, dependency analysis, contributor analytics, repository health metrics, and beginner-friendly project insights.

## Live Demo

**Frontend:** https://github-repo-analyzer-mu.vercel.app

**Backend API:** https://github-repo-analyzer-l5tt.onrender.com

---

## Highlights

* Full-stack application built with Next.js, Express.js, and MongoDB
* Integrates the GitHub REST API for repository analytics
* Generates repository health scores using repository metadata
* Provides language breakdown and contributor analytics
* Visualizes repository structure and timeline information
* Implements MongoDB-based caching to reduce GitHub API usage
* Generates beginner-friendly learning insights for open-source projects
* Production deployment using Vercel, Render, and MongoDB Atlas

---

## Overview

GitHub Repo Analyzer helps developers quickly understand any public GitHub repository without manually exploring source code, contributors, commits, project structure, and metadata.

Simply paste a public GitHub repository URL and the application generates:

* Repository statistics
* Language distribution charts
* Repository health score
* Contributor analytics
* Dependency analysis
* File structure visualization
* Repository timeline
* Beginner-friendly project insights
* Cached analysis history

The platform is designed for:

* Students learning from open-source projects
* Developers exploring unfamiliar repositories
* Recruiters evaluating repositories
* Contributors looking to understand project structure

---

## Features

### Repository Analysis

Analyze any public GitHub repository and retrieve:

* Repository name
* Owner information
* Description
* Stars
* Forks
* Watchers
* Open issues
* License information
* Topics and tags
* Default branch
* Creation date
* Last push date

---

### Language Distribution

Visualize repository language usage.

Features:

* Interactive doughnut chart
* Language percentage breakdown
* Language concentration analysis
* Repository balance scoring

Example:

* Python — 99.9%
* HTML — 0.1%
* Shell — 0.0%
* CSS — 0.0%

---

### Repository Health Score

Automatically calculates a repository health score using:

#### Freshness

* Recent commit activity
* Last push date

#### Community

* Number of contributors
* Community involvement

#### Activity

* Repository engagement
* Maintenance frequency

#### Balance

* Language diversity
* Contribution spread

The health score provides a quick overview of repository quality and maintenance status.

---

### Contributor Analytics

Displays:

* Top contributors
* Commit counts
* Contributor rankings
* Contribution distribution

Useful for understanding project ownership and community participation.

---

### Repository Timeline

Visualizes:

* Repository creation date
* Latest push date
* Analysis timestamp

Provides a quick lifecycle overview.

---

### Dependency Analysis

Automatically detects dependencies from repository metadata.

Current support:

* Node.js projects (`package.json`)

Displays:

* Production dependencies
* Development dependencies
* Dependency counts

Gracefully handles repositories without package metadata.

---

### File Structure Explorer

Displays repository structure including:

* Directories
* Source files
* Configuration files

Useful for quickly understanding project organization.

---

### Local Insights Engine

Generates educational insights directly from repository metadata.

#### What This Project Does

Provides a beginner-friendly explanation of repository purpose.

#### Tech Stack Breakdown

Explains:

* Primary language
* Supporting technologies
* Project ecosystem

#### Who Uses This

Suggests likely users and audiences.

#### Things to Learn

Highlights important concepts developers can learn from the repository.

#### Beginner Tips

Provides a roadmap for exploring unfamiliar codebases.

---

### Analysis History

Stores previous analyses in MongoDB.

Features:

* Analysis history page
* Recently analyzed repositories
* Quick retrieval of cached results
* Reduced GitHub API usage

---

### Smart Caching

To reduce GitHub API requests:

* Analysis results are cached in MongoDB
* Cache validity period: 24 hours
* Manual re-analysis supported

Benefits:

* Faster response times
* Lower API consumption
* Improved user experience

---

## Tech Stack

### Frontend

* Next.js 15
* React
* TypeScript
* Tailwind CSS
* Axios
* Recharts
* Lucide React

### Backend

* Node.js
* Express.js
* Axios
* Mongoose
* Express Rate Limit

### Database

* MongoDB Atlas

### External APIs

* GitHub REST API

---

## Deployment Architecture

| Service         | Platform        |
| --------------- | --------------- |
| Frontend        | Vercel          |
| Backend         | Render          |
| Database        | MongoDB Atlas   |
| Repository Data | GitHub REST API |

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

```text
config/
└── db.js
```

Database configuration and MongoDB connection.

### Controllers

```text
controllers/
└── repoController.js
```

Handles request processing and responses.

### Models

```text
models/
└── RepoAnalysis.js
```

MongoDB schemas and persistence logic.

### Routes

```text
routes/
└── repoRoutes.js
```

API route definitions.

### Services

```text
services/
├── cacheService.js
├── githubService.js
└── localInsightsService.js
```

Business logic and GitHub integration.

---

## Frontend Structure

### Pages

```text
app/
├── page.tsx
├── repo/page.tsx
└── history/page.tsx
```

### Components

```text
components/
├── layout/
├── repo/
├── theme/
└── ui/
```

Key components include:

* RepoHeader
* StatsGrid
* LanguageChart
* DependencyPanel
* ContributorList
* FileTree
* RepositoryOverview
* RepoTimeline
* HistoryCard
* LocalInsights

---

## API Endpoints

### Analyze Repository

```http
POST /api/repo/analyze
```

Request:

```json
{
  "repoUrl": "https://github.com/facebook/react"
}
```

---

### Get Analysis History

```http
GET /api/repo/history
```

Returns recently analyzed repositories.

---

### Clear Cache

```http
DELETE /api/repo/cache
```

Request:

```json
{
  "repoUrl": "https://github.com/facebook/react"
}
```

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

MONGODB_URI=your_mongodb_connection_string

GITHUB_TOKEN=your_github_personal_access_token
```

Start backend:

```bash
npm run dev
```

Backend runs at:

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

Start frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

---

## Usage

### Analyze a Repository

Paste a public repository URL:

```text
https://github.com/facebook/react
```

Click **Analyze Repository**.

The application automatically:

1. Fetches GitHub metadata
2. Retrieves language statistics
3. Fetches contributor information
4. Builds repository structure
5. Detects dependencies
6. Calculates repository health score
7. Generates educational insights
8. Stores results in cache

---

## Example Repositories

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

### AI-Powered Insights

* LLM-generated repository summaries
* Codebase walkthroughs
* Personalized learning recommendations

### Advanced Analytics

* Commit heatmaps
* Contributor growth trends
* Release analytics

### Repository Comparison

Compare repositories side-by-side.

### Export Features

* PDF reports
* CSV export
* Shareable links

### Authentication

* GitHub OAuth
* Saved repositories
* Personalized dashboards

---

## Challenges Solved

* GitHub API rate limiting
* Repository caching
* Dynamic file-tree generation
* Repository health scoring
* Contributor aggregation
* Metadata-driven insights generation
* Production deployment across multiple services

---

## Learning Outcomes

This project demonstrates:

* Full-stack application development
* REST API integration
* MongoDB data modeling
* Next.js App Router
* TypeScript development
* Data visualization
* Caching strategies
* Software architecture principles
* Production deployment workflows

---

## Screenshots

### Home Page

Paste any public GitHub repository URL and analyze it instantly.

![Home Page](docs/home/home.png)

---

### Repository Analysis

Detailed repository insights including statistics, health score, contributors, dependencies, file structure, and language distribution.

![Repository Analysis](docs/analysis/ss1.png)
![Repository Analysis](docs/analysis/ss2.png)
![Repository Analysis](docs/analysis/ss3.png)
![Repository Analysis](docs/analysis/ss4.png)
![Repository Analysis](docs/analysis/ss5.png)

---

### Analysis History

View recently analyzed repositories and retrieve cached results.

![History Page](docs/history/history.png)

### Home Page

* Repository URL input
* Feature overview
* Repository suggestions

### Repository Analysis

* Repository statistics
* Health score
* Language distribution
* Timeline
* Contributors
* Dependencies
* Local insights

### History Page

* Recently analyzed repositories
* Cached analysis retrieval

---

## Author

**Bhoomika Chourasiya**

B.Tech (Computer Science and Engineering)

Indian Institute of Technology Roorkee

GitHub: https://github.com/bmehak

---

## Acknowledgements

* GitHub REST API
* Next.js
* React
* Express.js
* MongoDB Atlas
* Vercel
* Render

