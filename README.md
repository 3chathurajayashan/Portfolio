 # Personal Portfolio – CI/CD Automation

A modern personal portfolio application developed using React and Vite, hosted on Vercel and integrated with an automated Continuous Integration and Continuous Deployment (CI/CD) pipeline using GitHub Actions.

This project demonstrates practical DevOps concepts, including automated build validation, workflow orchestration, secure credential management and production deployment automation.

## 1. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite 7 |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| 3D Graphics | Three.js, React Three Fiber |
| Routing | React Router DOM |
| Version Control | Git, GitHub |
| CI/CD Automation | GitHub Actions |
| CI Environment | GitHub-hosted Ubuntu Runner |
| Runtime | Node.js, npm |
| Deployment | Vercel CLI |
| Hosting | Vercel |

## 2. CI/CD Architecture

The application follows an automated CI/CD architecture in which GitHub Actions manages the integration, validation and deployment processes.

### High-Level Architecture

```mermaid
flowchart TB
    DEV["Developer"]
    LOCAL["Local Development Environment<br/>React + Vite"]
    GIT["Git Repository"]
    GH["GitHub Repository"]
    ACTIONS["GitHub Actions"]
    CI["Continuous Integration"]
    CD["Continuous Deployment"]
    VERCEL["Vercel Platform"]
    LIVE["Production Portfolio"]

    DEV --> LOCAL
    LOCAL --> GIT
    GIT -->|"git push"| GH
    GH -->|"Workflow Trigger"| ACTIONS
    ACTIONS --> CI
    CI -->|"CI Successful"| CD
    CD -->|"Vercel CLI"| VERCEL
    VERCEL --> LIVE
```

### Architecture Responsibilities

| Component | Responsibility |
|---|---|
| Developer | Develops and maintains the application |
| Git | Tracks source code changes |
| GitHub | Hosts the repository and triggers workflows |
| GitHub Actions | Orchestrates CI/CD automation |
| Ubuntu Runner | Executes workflow jobs |
| Vercel CLI | Builds and deploys the application |
| Vercel | Hosts and serves the production application |

## 3. Continuous Integration (CI)

Continuous Integration automatically validates application changes before they are considered ready for production.

### CI Workflow Triggers

The CI workflow executes when:

- Code is pushed to the `main` branch.
- A Pull Request targets the `main` branch.

### CI Pipeline Architecture

```mermaid
flowchart TD
    A["Workflow Trigger"] --> B["GitHub Actions Runner"]
    B --> C["Checkout Repository"]
    C --> D["Setup Node.js 22"]
    D --> E["Install Dependencies"]
    E --> F["npm ci"]
    F --> G["Production Build"]
    G --> H["npm run build"]
    H --> I{"Build Successful?"}

    I -->|"Yes"| J["CI Passed"]
    I -->|"No"| K["CI Failed"]

    J --> L["Deployment Eligible"]
    K --> M["Deployment Blocked"]
```

### CI Execution Steps

| Step | Operation | Description |
|---|---|---|
| 1 | Checkout | Retrieves repository source code |
| 2 | Setup Node.js | Configures the Node.js runtime |
| 3 | Dependency Installation | Installs dependencies using `npm ci` |
| 4 | Build Validation | Executes `npm run build` |
| 5 | Result Evaluation | Determines whether the CI pipeline succeeds |

The deployment stage is dependent on successful completion of the CI job.

## 4. Continuous Deployment (CD)

Continuous Deployment automates the release of successfully validated application changes to the production environment.

The project uses Vercel CLI to integrate GitHub Actions with the Vercel hosting platform.

### CD Pipeline Architecture

```mermaid
flowchart TD
    A["CI Pipeline Successful"] --> B{"Push to main?"}
    B -->|"No"| C["Skip Production Deployment"]
    B -->|"Yes"| D["Start CD Job"]
    D --> E["Authenticate with Vercel"]
    E --> F["Pull Production Configuration"]
    F --> G["Vercel Production Build"]
    G --> H["Deploy Prebuilt Application"]
    H --> I["Vercel Production Environment"]
    I --> J["Live Portfolio Updated"]
```

### CD Execution Steps

| Step | Operation | Description |
|---|---|---|
| 1 | CI Dependency | Waits for CI success |
| 2 | Authentication | Authenticates using Vercel credentials |
| 3 | Configuration | Retrieves production configuration |
| 4 | Production Build | Executes `vercel build --prod` |
| 5 | Deployment | Executes `vercel deploy --prebuilt --prod` |
| 6 | Production Release | Updates the live portfolio |

Pull Requests execute CI validation but do not trigger production deployments.

## 5. CI/CD Workflow Orchestration

The GitHub Actions workflow is responsible for coordinating the CI and CD jobs.

```mermaid
flowchart TB
    START["GitHub Event"]
    TRIGGER{"Event Type"}
    PUSH["Push to main"]
    PR["Pull Request"]
    CI["CI Job"]
    BUILD{"Build Successful?"}
    CD["CD Job"]
    DEPLOY["Production Deployment"]
    END["Production Updated"]
    FAIL["Workflow Failed"]

    START --> TRIGGER
    TRIGGER --> PUSH
    TRIGGER --> PR
    PUSH --> CI
    PR --> CI
    CI --> BUILD
    BUILD -->|"Yes"| CHECK{"Push Event?"}
    BUILD -->|"No"| FAIL
    CHECK -->|"Yes"| CD
    CHECK -->|"No"| END
    CD --> DEPLOY
    DEPLOY --> END
```

## 6. Secure Credential Management

The deployment process requires authentication between GitHub Actions and Vercel.

Sensitive credentials are managed using GitHub Repository Secrets.

| Secret | Purpose |
|---|---|
| `VERCEL_TOKEN` | Authenticates deployment requests |
| `VERCEL_ORG_ID` | Identifies the Vercel account or team |
| `VERCEL_PROJECT_ID` | Identifies the portfolio project |

Credentials are injected into the workflow at runtime rather than hardcoded into application source files.

## 7. Project Structure

```text
Portfolio/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
│
├── src/
│   ├── Components/
│   └── ...
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
└── README.md
```

## 8. Local Development

### Prerequisites

- Node.js
- npm
- Git

### Clone Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Portfolio
```

### Install Dependencies

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

### Run ESLint

```bash
npm run lint
```

### Build Production Application

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 9. Deployment Workflow

The intended production release process follows this sequence:

```text
Developer Makes Changes
         |
         v
    Git Commit
         |
         v
    Git Push
         |
         v
   GitHub Repository
         |
         v
   GitHub Actions
         |
         v
  CI: Build Validation
         |
         v
   CI Successful?
      /       \
    No         Yes
    |           |
    v           v
  Stop      CD Pipeline
                |
                v
        Vercel Authentication
                |
                v
         Production Build
                |
                v
       Vercel Deployment
                |
                v
       Live Portfolio
```

## 10. DevOps Learning Objectives

This project provides hands-on experience with:

- Continuous Integration and Continuous Deployment.
- GitHub Actions workflow configuration.
- Jobs, steps and workflow triggers.
- GitHub-hosted runners.
- Automated dependency installation.
- Production build validation.
- CI/CD dependency management.
- Secure secret management.
- Cloud deployment automation.
- Production release management.
- Pipeline failure detection and troubleshooting.

## 11. Application Links

| Resource | Link |
|---|---|
| Production Portfolio | [Add Vercel URL] |
| GitHub Repository | [Add GitHub URL] |
| CI/CD Workflows | [Add GitHub Actions URL] |

---

**Development and Automation:** React, Vite, GitHub Actions and Vercel.

*This project demonstrates the implementation of an automated CI/CD pipeline for a production-hosted frontend application.*
