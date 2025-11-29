# Git Setup and GitHub Push Guide

This guide walks you through setting up Git, creating a GitHub repository, and pushing the Dexterity website code.

## Prerequisites

- Git installed on your system
- GitHub account
- Terminal/Command Prompt access

## Step 1: Verify Git Installation

```bash
git --version
# Should output: git version 2.x.x
```

If not installed, download from: https://git-scm.com/downloads

## Step 2: Configure Git (First Time Only)

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

## Step 3: Initialize Git Repository (Already Done)

The repository has already been initialized. Verify with:

```bash
cd /c/Users/mohan/OneDrive/Desktop/web-pages323/dexterity-website
git status
```

## Step 4: Create .gitignore (Already Created)

The `.gitignore` file is already configured to exclude:
- node_modules/
- .env files
- Build artifacts
- IDE files
- OS files

## Step 5: Stage and Commit Files

```bash
# Add all files to staging
git add .

# Check what will be committed
git status

# Create first commit
git commit -m "Initial commit: Dexterity website - production-ready full-stack application

- Set up monorepo with frontend (Next.js) and backend (NestJS)
- Implemented luxury Black/White/Silver themed UI with Tailwind CSS
- Created complete database schema with Prisma (PostgreSQL)
- Added Docker and Kubernetes deployment configuration
- Set up CI/CD with GitHub Actions
- Configured security hardening (Helmet, rate limiting, CSRF)
- Added comprehensive documentation and deployment guides"
```

## Step 6: Create GitHub Repository

### Option A: Via GitHub Website

1. Go to https://github.com/new
2. Repository name: `dexterity-website`
3. Description: `Production-ready personal portfolio + services + courses + docs website`
4. Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

### Option B: Via GitHub CLI

```bash
# Install GitHub CLI from: https://cli.github.com/

# Login to GitHub
gh auth login

# Create repository
gh repo create dexterity-website --public --source=. --remote=origin --push
```

## Step 7: Connect Local Repository to GitHub

```bash
# Add remote origin (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/dexterity-website.git

# Verify remote
git remote -v
```

## Step 8: Push to GitHub

```bash
# Push main branch
git push -u origin main
```

If you get an authentication error, you may need to use a Personal Access Token:

### Creating a Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name: "Dexterity Website"
4. Select scopes: `repo` (full control)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)

### Using the Token

```bash
# Push with token (you'll be prompted for username and password)
git push -u origin main
# Username: your-github-username
# Password: paste-your-personal-access-token
```

Or configure Git to remember credentials:

```bash
# Cache credentials for 1 hour
git config --global credential.helper 'cache --timeout=3600'

# Or store permanently (less secure)
git config --global credential.helper store
```

## Step 9: Verify Push

Visit your repository on GitHub:
```
https://github.com/USERNAME/dexterity-website
```

You should see all your files there!

## Step 10: Set Up GitHub Secrets for CI/CD

For GitHub Actions workflows to work, add secrets:

1. Go to your repository on GitHub
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"

Add these secrets:
- `SENTRY_DSN`: Your Sentry DSN
- `KUBE_CONFIG`: Your Kubernetes config (base64 encoded)
- `SLACK_WEBHOOK`: Slack webhook for notifications (optional)

## Common Git Workflows

### Making Changes

```bash
# Check current status
git status

# Add specific files
git add filename.ts

# Or add all changed files
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push
```

### Creating a Feature Branch

```bash
# Create and switch to new branch
git checkout -b feature/new-feature

# Make changes, add, commit

# Push branch to GitHub
git push -u origin feature/new-feature

# Create Pull Request on GitHub website
```

### Syncing with Remote

```bash
# Fetch latest changes
git fetch origin

# Pull latest changes
git pull origin main

# Or pull and rebase
git pull --rebase origin main
```

### Viewing History

```bash
# View commit history
git log

# View compact history
git log --oneline

# View specific file history
git log -- path/to/file
```

## Branch Protection (Recommended)

Set up branch protection for `main`:

1. Repository Settings → Branches
2. Add rule for `main` branch
3. Enable:
   - Require pull request reviews
   - Require status checks to pass (CI tests)
   - Include administrators

## .env Files Security

**IMPORTANT**: Never commit `.env` files to Git!

The `.gitignore` already excludes:
- `.env`
- `.env.local`
- `.env.*.local`

Always use `.env.example` as a template.

## Large Files

If you have large files (> 100MB), consider using Git LFS:

```bash
# Install Git LFS
git lfs install

# Track large file types
git lfs track "*.zip"
git lfs track "*.tar.gz"

# Add .gitattributes
git add .gitattributes
git commit -m "Configure Git LFS"
```

## Troubleshooting

### Error: "remote: Permission denied"

- Verify you're using the correct GitHub username
- Check your Personal Access Token is valid
- Ensure the repository exists

### Error: "Updates were rejected"

```bash
# Pull latest changes first
git pull origin main

# Resolve conflicts if any, then
git push
```

### Error: "File too large"

```bash
# Remove file from Git history
git rm --cached large-file.zip

# Or use Git LFS (see above)
```

### Undo Last Commit (not pushed)

```bash
# Keep changes
git reset --soft HEAD~1

# Discard changes
git reset --hard HEAD~1
```

## GitHub Actions

Once pushed, GitHub Actions will automatically:
1. Run CI tests on every push/PR
2. Build Docker images on main branch
3. Deploy on version tags

Monitor workflows at:
```
https://github.com/USERNAME/dexterity-website/actions
```

## Next Steps

After pushing to GitHub:

1. ✅ Verify all files are present
2. ✅ Check GitHub Actions workflows run successfully
3. ✅ Add repository description and tags
4. ✅ Create GitHub Releases for versions
5. ✅ Set up branch protection rules
6. ✅ Configure GitHub Secrets for deployment
7. ✅ Add badges to README (build status, etc.)

## Useful Git Commands Cheat Sheet

```bash
# Status
git status                          # Check status
git diff                            # Show changes
git log                             # View history

# Branches
git branch                          # List branches
git branch feature-name             # Create branch
git checkout feature-name           # Switch branch
git checkout -b feature-name        # Create and switch
git branch -d feature-name          # Delete branch

# Staging
git add file.txt                    # Stage specific file
git add .                           # Stage all files
git reset file.txt                  # Unstage file

# Committing
git commit -m "Message"             # Commit with message
git commit --amend                  # Amend last commit

# Remote
git remote -v                       # List remotes
git fetch origin                    # Fetch from remote
git pull origin main                # Pull from main
git push origin main                # Push to main
git push --tags                     # Push tags

# Undoing
git checkout -- file.txt            # Discard changes
git reset --hard HEAD               # Reset to HEAD
git revert commit-hash              # Revert commit

# Tags
git tag v1.0.0                      # Create tag
git push origin v1.0.0              # Push tag
git tag -d v1.0.0                   # Delete local tag
```

## Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [GitHub CLI Documentation](https://cli.github.com/manual/)

---

For questions or issues, refer to the main [README.md](../README.md) or create an issue on GitHub.
