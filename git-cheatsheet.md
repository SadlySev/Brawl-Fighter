# Essential Git Commands Cheat Sheet

A quick reference guide for everyday Git workflows, including setup, daily changes, syncing, branching, and undoing mistakes.

---

To use git push/pull remote On Acode, you will need a Personal Access Token(PAT) on GitHub
Go to settings > Developer settings > Personal access tokens
After you generate the token, Look at [Readme.md](./Readme.md)

# Git Pull Request Workflow (`Brawl-Fighter`)

Direct pushes to `main` are blocked by repository rules. Follow these steps whenever making changes.

---

## 1. Sync `main` Before Starting
Switch to `main` and download the latest changes from GitHub:

```bash
git checkout main
git pull origin main
```

**Verify:** `git status` shows `On branch main` and `Your branch is up to date with 'origin/main'`.

---

## 2. Create a Feature Branch
Create and switch to a new branch named after your task (e.g., `feat/add-combat` or `fix/readme`):

```bash
git checkout -b feat/your-change-name
```

**Verify:** `git branch` shows `*` next to `feat/your-change-name`.

---

## 3. Commit and Push Your Branch
Make your edits, stage and commit them, then push the branch to GitHub:

```bash
git add .
git commit -m "Describe your change"
git push -u origin feat/your-change-name
```

**Verify:** The terminal prints a pull request URL (`https://github.com/SadlySev/Brawl-Fighter/pull/new/feat/your-change-name`).

---

## 4. Open and Merge the Pull Request on GitHub
1. Open the URL printed in your terminal (or go to `https://github.com/SadlySev/Brawl-Fighter` and click **Compare & pull request**).
2. Confirm **base** is `main` and **compare** is `feat/your-change-name`.
3. Add a title and description, then click **Create pull request**.
4. Wait for any required reviews or checks to pass, then click **Merge pull request** → **Confirm merge**.

**Verify:** The pull request badge turns purple and reads **Merged**.

---

## 5. Clean Up Locally
Switch back to `main`, pull the merged changes, and delete your local feature branch:

```bash
git checkout main
git pull origin main
git branch -d feat/your-change-name
```

**Verify:** `git branch` lists only `main`.

---

## Quick Fix: Accidentally Committed to `main`
If `git push` fails with `GH013: Repository rule violations found for refs/heads/main`, move your unpushed commit to a new branch without losing your work:

```bash
git branch feat/my-changes
git reset --hard origin/main
git checkout feat/my-changes
git push -u origin feat/my-changes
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
