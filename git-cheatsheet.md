# Essential Git Commands Cheat Sheet

A quick reference guide for everyday Git workflows, including setup, daily changes, syncing, branching, and undoing mistakes.

---

To use git push/pull remote On Acode, you will need a Personal Access Token(PAT) on GitHub
Go to settings > Developer settings > Personal access tokens
After you generate the token, Look at [Readme.md](./Readme.md)
```bash
git config --global credential.helper cache
Verification : git conf   --global credential.helper > output cache
```


## 1. Initial Setup & Configuration
Configure your identity and preferences once on a new device.

| Command | Description |
| :--- | :--- |
| `git config --global user.name "Your Name"` | Set the name attached to your commits |
| `git config --global user.email "you@example.com"` | Set the email attached to your commits |
| `git config --list` | View all current Git configuration settings |

---

## 2. Starting a Project
Create a new local repository or download an existing one.

| Command | Description |
| :--- | :--- |
| `git init` | (Only for starting new project, if project already exist just clone) Initialize a new Git repository in the current folder |
| `git clone <repository-url>` | Download an existing remote repository to your device |

---

## 3. Daily Workflow (Stage & Commit)
Track changes and save snapshots of your work locally.

| Command | Description |
| :--- | :--- |
| `git status` | Check which files are modified, staged, or untracked |
| `git add <file>` | Stage a specific file for the next commit |
| `git add .` | Stage all modified and new files in the current directory |
| `git commit -m "Commit message"` | Save staged changes to history with a descriptive message |
| `git diff` | View unstaged line-by-line changes in your files |

---

## 4. Syncing with Remote (GitHub / GitLab)
Upload your commits or download updates from another device.

| Command | Description |
| :--- | :--- |
| `git remote -v` | Show connected remote repository URLs |
| `git remote add origin <url>` | Link a local repository to a remote server |
| `git push` | Upload your local commits to the remote repository |
| `git push -u origin main` | Push a new branch for the first time and set upstream tracking |
| `git pull` | Fetch and merge the latest remote updates into your local files |
| `git fetch` | Download remote changes without modifying your local files yet |

---

## 5. Branching & Merging
Work on new features or fixes without affecting your main codebase.

| Command | Description |
| :--- | :--- |
| `git branch` | List all local branches (`*` marks your current branch) |
| `git branch <branch-name>` | Create a new branch |
| `git switch <branch-name>` | Switch to an existing branch (modern alternative to `checkout`) |
| `git switch -c <branch-name>` | Create and switch to a new branch in one step |
| `git merge <branch-name>` | Merge changes from `<branch-name>` into your current branch |
| `git branch -d <branch-name>` | Delete a local branch after it has been merged |

---

## 6. Viewing History
Inspect past commits and project logs.

| Command | Description |
| :--- | :--- |
| `git log` | View full commit history |
| `git log --oneline` | View a compact, one-line-per-commit history |
| `git log -n 5` | View only the 5 most recent commits |

---

## 7. Undoing Mistakes & Temporary Saves
Fix errors or safely set aside unfinished work.

| Command | Description |
| :--- | :--- |
| `git stash` | Temporarily save uncommitted changes and clean your working tree |
| `git stash pop` | Reapply your most recently stashed changes |
| `git restore <file>` | Discard uncommitted changes in a specific file (cannot be undone) |
| `git restore --staged <file>` | Unstage a file while keeping your edits intact |
| `git commit --amend -m "New message"` | Edit the message (or add staged files) of your last commit |
| `git revert <commit-hash>` | Safely undo a past commit by creating a new reversing commit |
