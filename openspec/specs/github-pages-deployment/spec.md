# github-pages-deployment Specification

## Purpose

Configures static site generation and automated GitHub Pages deployment for the custom domain `https://liquidcomputing.io`.

## Requirements

### Requirement: Custom domain root deployment configuration
The system SHALL configure the static site canonical URL to `https://liquidcomputing.io` with root base path `/` and include a `CNAME` file containing `liquidcomputing.io` in the published static output so custom domain routing persists across deployments.

#### Scenario: Production build emits CNAME and root-relative links
- **WHEN** the production build finishes
- **THEN** the output directory contains a `CNAME` file with exact host `liquidcomputing.io` and all internal links and canonical URLs resolve from `/` under `https://liquidcomputing.io`

### Requirement: Automated GitHub Actions deployment to GitHub Pages
The system SHALL include a GitHub Actions workflow that installs dependencies, runs the production build (including search index generation), uploads the static Pages artifact, and deploys to GitHub Pages on pushes to the default branch and on manual workflow dispatch.

#### Scenario: Push to default branch triggers deployment workflow
- **WHEN** commits are pushed to the default branch (`main`)
- **THEN** the GitHub Actions workflow builds the static site, generates the search index, and deploys the artifact to GitHub Pages using official Pages deployment actions
